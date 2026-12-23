function siteOrigin(req) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(
      /\/+$/,
      ""
    );
  }

  const host =
    req.headers["x-forwarded-host"] ||
    req.headers.host;

  const protocol =
    req.headers["x-forwarded-proto"] ||
    "https";

  return `${protocol}://${host}`;
}


function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


export default async function handler(
  req,
  res
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const {
      reservationId,

      to,
      cleanerName:
        suppliedCleanerName,
      propertyName:
        suppliedPropertyName,
      guestName:
        suppliedGuestName,
      checkoutDate:
        suppliedCheckoutDate,
      confirmationToken:
        suppliedConfirmationToken
    } = req.body || {};


    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({
        error:
          "RESEND_API_KEY is not configured"
      });
    }


    let cleanerEmail =
      to || null;

    let cleanerName =
      suppliedCleanerName ||
      "Melissa";

    let propertyName =
      suppliedPropertyName ||
      null;

    let guestName =
      suppliedGuestName ||
      "Guest";

    let checkoutDate =
      suppliedCheckoutDate ||
      null;

    let confirmationToken =
      suppliedConfirmationToken ||
      null;

    let notificationContext =
      null;

    const partnerNotificationErrors =
      [];


    /*
      If reservationId was supplied,
      load the cleaning assignment,
      reservation, and property from
      Supabase.

      This keeps the API compatible
      with both calling methods.
    */
    if (reservationId) {
      if (
        !process.env.NEXT_PUBLIC_SUPABASE_URL ||
        !process.env.SUPABASE_SECRET_KEY
      ) {
        return res.status(500).json({
          error:
            "Server configuration is incomplete"
        });
      }


      const supabaseUrl =
        process.env
          .NEXT_PUBLIC_SUPABASE_URL;

      const secretKey =
        process.env
          .SUPABASE_SECRET_KEY;


      const authHeaders = {
        apikey:
          secretKey,

        Authorization:
          `Bearer ${secretKey}`
      };


      let cleaning = null;


      for (
        let attempt = 0;
        attempt < 10;
        attempt++
      ) {
        const cleaningResponse =
          await fetch(
            `${supabaseUrl}/rest/v1/cleaning_assignments?reservation_id=eq.${encodeURIComponent(
              reservationId
            )}&select=*&limit=1`,
            {
              headers:
                authHeaders
            }
          );


        if (!cleaningResponse.ok) {
          throw new Error(
            `Could not load cleaning assignment: ${await cleaningResponse.text()}`
          );
        }


        const cleaningRows =
          await cleaningResponse.json();


        cleaning =
          cleaningRows[0] ||
          null;


        if (
          cleaning &&
          cleaning.cleaner_email &&
          cleaning.confirmation_token
        ) {
          break;
        }


        await new Promise(
          resolve =>
            setTimeout(
              resolve,
              500
            )
        );
      }


      if (!cleaning) {
        cleaning = {};
      }


      const reservationResponse =
        await fetch(
          `${supabaseUrl}/rest/v1/reservations?id=eq.${encodeURIComponent(
            reservationId
          )}&select=*&limit=1`,
          {
            headers:
              authHeaders
          }
        );


      if (!reservationResponse.ok) {
        throw new Error(
          `Could not load reservation: ${await reservationResponse.text()}`
        );
      }


      const reservationRows =
        await reservationResponse.json();


      const reservation =
        reservationRows[0] ||
        null;


      if (!reservation) {
        return res.status(404).json({
          error:
            "Reservation could not be found"
        });
      }


      let property = null;


      if (reservation.property_id) {
        const propertyResponse =
          await fetch(
            `${supabaseUrl}/rest/v1/properties?id=eq.${encodeURIComponent(
              reservation.property_id
            )}&select=*&limit=1`,
            {
              headers:
                authHeaders
            }
          );


        if (!propertyResponse.ok) {
          throw new Error(
            `Could not load property: ${await propertyResponse.text()}`
          );
        }


        const propertyRows =
          await propertyResponse.json();


        property =
          propertyRows[0] ||
          null;
      }


      /*
        Fox and Berger are notified only after the first confirmed payment,
        because this endpoint is called from the first-payment booking flow.
        Each recipient is logged separately so repeat calls cannot send duplicates.
      */
      const calendarPartners = [
        {
          name:
            "Tony Florentine",
          company:
            "Fox Real Estate",
          email:
            "tonyf@foxocnj.com"
        },
        {
          name:
            "Eugene Kalatsjov",
          company:
            "Berger Real Estate",
          email:
            "ek@bergerrealty.com"
        }
      ];

      const bookingPropertyName =
        property?.name ||
        suppliedPropertyName ||
        "Down the Shore rental";

      const bookingAddress =
        property?.address ||
        property?.property_address ||
        property?.street_address ||
        "";

      const blockStart =
        reservation.arrival_date ||
        "";

      const blockEnd =
        reservation.departure_date ||
        "";

      for (
        const partner of
        calendarPartners
      ) {
        try {
          const priorPartnerResponse =
            await fetch(
              `${supabaseUrl}/rest/v1/reservation_notifications?reservation_id=eq.${encodeURIComponent(
                reservationId
              )}&notification_type=eq.calendar_block&recipient_email=eq.${encodeURIComponent(
                partner.email
              )}&select=id&limit=1`,
              {
                headers:
                  authHeaders
              }
            );

          if (!priorPartnerResponse.ok) {
            throw new Error(
              `Could not check ${partner.company} notification history: ${await priorPartnerResponse.text()}`
            );
          }

          const priorPartnerNotifications =
            await priorPartnerResponse.json();

          if (
            priorPartnerNotifications.length
          ) {
            continue;
          }

          const partnerSubject =
            `Block dates — ${bookingPropertyName} — ${blockStart} to ${blockEnd}`;

          const partnerHtml = `
            <div style="
              font-family:Arial,Helvetica,sans-serif;
              max-width:620px;
              margin:0 auto;
              line-height:1.6;
              color:#172334;
            ">
              <h2 style="
                color:#0d2b4d;
                font-family:Georgia,'Times New Roman',serif;
                font-weight:400;
              ">
                Down the Shore
              </h2>

              <p>
                Hi ${esc(partner.name)},
              </p>

              <p>
                An owner rental has been confirmed and paid.
                Please block the following dates on your rental calendar.
              </p>

              <div style="
                background:#f7f4ef;
                padding:18px;
                margin:20px 0;
              ">
                <strong>
                  ${esc(bookingPropertyName)}
                </strong>

                ${bookingAddress
                  ? `<br>${esc(bookingAddress)}`
                  : ""}

                <br><br>

                <strong>
                  ${esc(blockStart)} through ${esc(blockEnd)}
                </strong>
              </div>

              <p>
                Thank you!<br>
                Janis<br>
                Down the Shore
              </p>
            </div>
          `;

          const partnerEmailResponse =
            await fetch(
              "https://api.resend.com/emails",
              {
                method:
                  "POST",

                headers: {
                  Authorization:
                    `Bearer ${process.env.RESEND_API_KEY}`,

                  "Content-Type":
                    "application/json"
                },

                body:
                  JSON.stringify({
                    from:
                      "Down the Shore <bookings@mail.downtheshore.me>",

                    to: [
                      partner.email
                    ],

                    bcc: [
                      process.env.OWNER_EMAIL ||
                      "janisbenstock@gmail.com"
                    ],

                    subject:
                      partnerSubject,

                    html:
                      partnerHtml
                  })
              }
            );

          let partnerEmailData = {};

          try {
            partnerEmailData =
              await partnerEmailResponse.json();
          } catch (_) {}

          if (!partnerEmailResponse.ok) {
            throw new Error(
              partnerEmailData.message ||
              `${partner.company} email failed`
            );
          }

          const partnerRecordResponse =
            await fetch(
              `${supabaseUrl}/rest/v1/reservation_notifications`,
              {
                method:
                  "POST",

                headers: {
                  ...authHeaders,
                  "Content-Type":
                    "application/json",
                  Prefer:
                    "return=minimal"
                },

                body:
                  JSON.stringify({
                    reservation_id:
                      reservationId,
                    notification_type:
                      "calendar_block",
                    recipient_email:
                      partner.email,
                    sent_at:
                      new Date().toISOString(),
                    details: {
                      company:
                        partner.company,
                      arrival_date:
                        blockStart,
                      departure_date:
                        blockEnd
                    }
                  })
              }
            );

          if (!partnerRecordResponse.ok) {
            throw new Error(
              `Could not record ${partner.company} notification: ${await partnerRecordResponse.text()}`
            );
          }
        } catch (partnerError) {
          console.error(
            `${partner.company} calendar notification error:`,
            partnerError
          );

          partnerNotificationErrors.push(
            `${partner.company}: ${partnerError.message}`
          );
        }
      }

      cleanerEmail =
        cleaning.cleaner_email ||
        cleanerEmail;


      cleanerName =
        cleaning.cleaner_name ||
        cleanerName;


      propertyName =
        property?.name ||
        suppliedPropertyName ||
        "Down the Shore rental";


      guestName =
        reservation.guest_name ||
        suppliedGuestName ||
        "Guest";


      checkoutDate =
        cleaning.checkout_date ||
        reservation.departure_date ||
        suppliedCheckoutDate;


      confirmationToken =
        cleaning.confirmation_token ||
        suppliedConfirmationToken;


      const notificationResponse =
        await fetch(
          `${supabaseUrl}/rest/v1/reservation_notifications?reservation_id=eq.${encodeURIComponent(
            reservationId
          )}&notification_type=eq.cleaner_assignment&recipient_email=eq.${encodeURIComponent(
            cleanerEmail
          )}&select=id&limit=1`,
          {
            headers:
              authHeaders
          }
        );


      if (!notificationResponse.ok) {
        throw new Error(
          `Could not check cleaner notification history: ${await notificationResponse.text()}`
        );
      }


      const priorNotifications =
        await notificationResponse.json();


      if (priorNotifications.length) {
        return res.status(200).json({
          success: true,
          skipped: true,
          reason:
            "Cleaner email already sent"
        });
      }


      notificationContext = {
        supabaseUrl,
        authHeaders,
        cleaningId:
          cleaning.id,
        reservationId
      };
    }


    /*
      Direct-data mode.

      This is what the restored
      owner.js and the Save cleaner
      button currently send.
    */
    if (!cleanerEmail) {
      return res.status(400).json({
        error:
          "Missing cleaner email"
      });
    }


    if (!propertyName) {
      return res.status(400).json({
        error:
          "Missing property name"
      });
    }


    if (!checkoutDate) {
      return res.status(400).json({
        error:
          "Missing checkout date"
      });
    }


    if (!confirmationToken) {
      return res.status(400).json({
        error:
          "Missing cleaning confirmation token"
      });
    }


    const confirmationUrl =
      `${siteOrigin(
        req
      )}/cleaning-confirm.html?token=${encodeURIComponent(
        confirmationToken
      )}`;


    const subject =
      `Cleaning needed — ${propertyName} — ${checkoutDate}`;


    const html = `
      <div style="
        font-family:Arial,Helvetica,sans-serif;
        max-width:600px;
        margin:0 auto;
        line-height:1.6;
        color:#172334;
      ">

        <h2 style="
          color:#0d2b4d;
          font-family:Georgia,'Times New Roman',serif;
          font-weight:400;
        ">
          Down the Shore
        </h2>

        <p>
          Hi ${esc(cleanerName)},
        </p>

        <p>
          A cleaning is needed for:
        </p>

        <div style="
          background:#f7f4ef;
          padding:18px;
          margin:20px 0;
        ">

          <strong>
            ${esc(propertyName)}
          </strong>

          <br>

          Checkout date:
          <strong>
            ${esc(checkoutDate)}
          </strong>

          ${
            guestName
              ? `
                <br>
                Guest:
                ${esc(guestName)}
              `
              : ""
          }

        </div>

        <p>
          Please confirm that you can
          handle this cleaning.
        </p>

        <p style="margin:24px 0;">
          <a
            href="${esc(
              confirmationUrl
            )}"
            style="
              display:inline-block;
              background:#0d2b4d;
              color:#ffffff;
              text-decoration:none;
              padding:13px 20px;
              border-radius:6px;
              font-weight:bold;
            "
          >
            Confirm cleaning
          </a>
        </p>

        <p>
          Thank you!<br>
          Janis<br>
          Down the Shore
        </p>

      </div>
    `;


    const emailResponse =
      await fetch(
        "https://api.resend.com/emails",
        {
          method: "POST",

          headers: {
            Authorization:
              `Bearer ${process.env.RESEND_API_KEY}`,

            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify({
              from:
                "Down the Shore <bookings@mail.downtheshore.me>",

              to: [
                cleanerEmail
              ],

              bcc: [
                process.env.OWNER_EMAIL ||
                "janisbenstock@gmail.com"
              ],

              subject,

              html
            })
        }
      );


    let emailData = {};


    try {
      emailData =
        await emailResponse.json();
    } catch (_) {}


    if (!emailResponse.ok) {
      console.error(
        "Cleaner email Resend error:",
        emailData
      );


      return res
        .status(
          emailResponse.status
        )
        .json({
          error:
            "Cleaner email failed",

          details:
            emailData
        });
    }


    if (notificationContext) {
      const recordResponse =
        await fetch(
          `${notificationContext.supabaseUrl}/rest/v1/reservation_notifications`,
          {
            method:
              "POST",

            headers: {
              ...notificationContext.authHeaders,
              "Content-Type":
                "application/json",
              Prefer:
                "return=minimal"
            },

            body:
              JSON.stringify({
                reservation_id:
                  notificationContext.reservationId,
                notification_type:
                  "cleaner_assignment",
                recipient_email:
                  cleanerEmail,
                sent_at:
                  new Date().toISOString(),
                details: {
                  cleaning_assignment_id:
                    notificationContext.cleaningId,
                  checkout_date:
                    checkoutDate
                }
              })
          }
        );


      if (!recordResponse.ok) {
        console.error(
          "Cleaner notification history could not be recorded:",
          await recordResponse.text()
        );
      }
    }


    if (
      partnerNotificationErrors.length
    ) {
      return res.status(502).json({
        error:
          "The cleaner email was sent, but one or more calendar notices failed.",
        details:
          partnerNotificationErrors
      });
    }

    return res.status(200).json({
      success: true,
      confirmationUrl,
      data:
        emailData
    });

  } catch (error) {
    console.error(
      "cleaning-assigned error:",
      error
    );


    return res.status(500).json({
      error:
        error.message ||
        "Internal server error"
    });
  }
}
