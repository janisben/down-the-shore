const cfg = window.SITE_DATA.supabase;


const ownerPortalFixStyle =
  document.createElement("style");

ownerPortalFixStyle.textContent = `
  .payment-summary-grid {
    display:block !important;
  }

  .payment-summary-item {
    display:flex !important;
    align-items:center !important;
    justify-content:space-between !important;
    gap:18px !important;
    min-width:0 !important;
    overflow:visible !important;
    padding:10px 0 !important;
    border:0 !important;
    border-bottom:1px solid var(--line) !important;
    background:transparent !important;
  }

  .payment-summary-item:last-child {
    border-bottom:0 !important;
  }

  .payment-summary-label {
    min-width:0 !important;
    font-size:15px !important;
    line-height:1.25 !important;
  }

  .payment-summary-value {
    flex:0 0 auto !important;
    min-width:0 !important;
    font-size:20px !important;
    line-height:1.15 !important;
    white-space:nowrap !important;
    overflow:visible !important;
  }

  .payment-history-row {
    display:grid !important;
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    align-items:end !important;
    gap:8px !important;
  }

  .payment-history-row label {
    display:grid !important;
    gap:4px !important;
    font-size:12px !important;
    font-weight:700 !important;
    color:var(--muted) !important;
  }

  .payment-history-row input,
  .payment-history-row select {
    width:100% !important;
    min-width:0 !important;
    box-sizing:border-box !important;
    padding:8px !important;
    border:1px solid #cfd5dd !important;
    border-radius:7px !important;
    background:#fff !important;
  }

  .payment-history-row .payment-history-date,
  .payment-history-row .payment-history-save {
    grid-column:1 / -1 !important;
  }

  .payment-schedule-summary {
    display:block !important;
  }

  .payment-schedule-summary .payment-summary-item {
    width:100% !important;
    box-sizing:border-box !important;
  }

  .payment-schedule-row {
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    align-items:end !important;
    gap:10px !important;
  }

  .payment-schedule-row label {
    display:grid !important;
    gap:4px !important;
    min-width:0 !important;
    font-size:12px !important;
    font-weight:700 !important;
    color:var(--muted) !important;
  }

  .payment-schedule-row label:first-child,
  .payment-schedule-actions {
    grid-column:1 / -1 !important;
  }

  .payment-schedule-actions {
    display:flex !important;
    align-items:center !important;
    justify-content:space-between !important;
    gap:10px !important;
    flex-wrap:wrap !important;
  }

  .payment-schedule-actions .row {
    margin-top:0 !important;
  }

  .payment-log-row {
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
  }

  .payment-log-row button {
    grid-column:1 / -1 !important;
  }

  .reservation-documents {
    margin-top:16px !important;
    padding-top:14px !important;
    border-top:1px solid var(--line) !important;
  }

  .reservation-document-list {
    display:grid !important;
    gap:8px !important;
    margin:10px 0 !important;
  }

  .reservation-document-row {
    padding:10px !important;
    border:1px solid var(--line) !important;
    border-radius:8px !important;
    background:#fff !important;
  }

  .reservation-document-title {
    font-weight:700 !important;
    color:var(--navy) !important;
  }

  .reservation-document-description {
    margin-top:4px !important;
    white-space:pre-wrap !important;
  }

  .reservation-document-actions {
    display:flex !important;
    gap:8px !important;
    margin-top:8px !important;
    flex-wrap:wrap !important;
  }

  .reservation-document-form {
    display:grid !important;
    grid-template-columns:1fr !important;
    gap:8px !important;
    padding:12px !important;
    border:1px dashed #cfd5dd !important;
    border-radius:8px !important;
    background:#fbfcfd !important;
  }

  .reservation-document-form label {
    display:grid !important;
    gap:4px !important;
    font-size:12px !important;
    font-weight:700 !important;
    color:var(--muted) !important;
  }

  .reservation-document-form input,
  .reservation-document-form textarea {
    width:100% !important;
    min-width:0 !important;
    box-sizing:border-box !important;
    padding:9px !important;
    border:1px solid #cfd5dd !important;
    border-radius:7px !important;
    background:#fff !important;
  }

  .payment-log-row input,
  .payment-log-row select {
    width:100% !important;
    min-width:0 !important;
    box-sizing:border-box !important;
  }

  .card.res,
  .card.res * {
    min-width:0;
  }

  .card.res .actions {
    position:relative;
    z-index:2;
  }

  .card.res button[data-action="create_lease"] {
    pointer-events:auto !important;
    cursor:pointer !important;
  }

  @media (max-width:700px) {
    .payment-history-row {
      grid-template-columns:1fr !important;
      gap:4px !important;
    }

    .payment-log-row {
      grid-template-columns:1fr !important;
    }
  }
`;

document.head.appendChild(
  ownerPortalFixStyle
);



let token =
  sessionStorage.getItem("dts_token") || "";


let calendarDate =
  new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  );

let calendarViewMode = "month";


let pricingCalendarDate =
  new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  );

let currentRateEditId = "";


let currentReservations = [];
let currentProperties = [];
let currentCleanings = [];
let currentRatePeriods = [];
let currentPayments = [];
let currentPaymentSchedule = [];
let currentPropertyPhotos = [];
let currentLeases = [];
let currentReservationDocuments = [];




const loginView =
  document.getElementById("loginView");


const portalView =
  document.getElementById("portalView");


const loginForm =
  document.getElementById("loginForm");


const loginMessage =
  document.getElementById("loginMessage");


const portalMessage =
  document.getElementById("portalMessage");


const reservationList =
  document.getElementById("reservationList");


const logoutButton =
  document.getElementById("logoutButton");


const manualReservationForm =
  document.getElementById("manualReservationForm");


const manualReservationMessage =
  document.getElementById("manualReservationMessage");


const manualAmountDueInput =
  manualReservationForm
    ?.querySelector(
      '[name="amount_due"]'
    );

if (manualAmountDueInput) {
  manualAmountDueInput.type =
    "text";

  manualAmountDueInput.inputMode =
    "decimal";

  manualAmountDueInput.removeAttribute(
    "min"
  );

  manualAmountDueInput.removeAttribute(
    "step"
  );

  manualAmountDueInput.setAttribute(
    "autocomplete",
    "off"
  );
}


const manualProperty =
  document.getElementById("manualProperty");


const bookingSource =
  document.getElementById("bookingSource");


const brokerageFields =
  document.getElementById("brokerageFields");


const ownerCalendar =
  document.getElementById("ownerCalendar");


const calendarPrev =
  document.getElementById("calendarPrev");


const calendarNext =
  document.getElementById("calendarNext");


const calendarToday =
  document.getElementById("calendarToday");


const calendarJump =
  document.getElementById("calendarJump");


const calendarYearView =
  document.getElementById("calendarYearView");


const cleaningList =
  document.getElementById("cleaningList");


const cleaningMessage =
  document.getElementById("cleaningMessage");


const ratePeriodForm =
  document.getElementById("ratePeriodForm");


const ratePeriodMessage =
  document.getElementById("ratePeriodMessage");


const ratePeriodsList =
  document.getElementById("ratePeriodsList");


const rateProperty =
  document.getElementById("rateProperty");


const rateStayRule =
  document.getElementById("rateStayRule");


const pricingCalendar =
  document.getElementById("pricingCalendar");


const pricingCalendarProperty =
  document.getElementById("pricingCalendarProperty");


const pricingCalendarPrev =
  document.getElementById("pricingCalendarPrev");


const pricingCalendarToday =
  document.getElementById("pricingCalendarToday");


const pricingCalendarNext =
  document.getElementById("pricingCalendarNext");


const pricingCalendarJump =
  document.getElementById("pricingCalendarJump");


const propertySettingsList =
  document.getElementById("propertySettingsList");


const propertySettingsMessage =
  document.getElementById("propertySettingsMessage");




const dashboardStats =
  document.getElementById("dashboardStats");


const dashboardCalendar =
  document.getElementById("dashboardCalendar");


const dashboardPendingList =
  document.getElementById("dashboardPendingList");


const dashboardUpcoming =
  document.getElementById("dashboardUpcoming");


const pendingReservationList =
  document.getElementById("pendingReservationList");


const sidebarPendingCount =
  document.getElementById("sidebarPendingCount");


const ownerPageTitle =
  document.getElementById("ownerPageTitle");


const ownerPageSubtitle =
  document.getElementById("ownerPageSubtitle");


const photoProperty =
  document.getElementById("photoProperty");

const photoFiles =
  document.getElementById("photoFiles");

const uploadPhotosButton =
  document.getElementById("uploadPhotosButton");

const photoManagerMessage =
  document.getElementById("photoManagerMessage");

const photoGrid =
  document.getElementById("photoGrid");




const headers = (extra = {}) => ({
  apikey: cfg.publishableKey,
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
  ...extra
});




function message(
  el,
  text,
  isError = false
) {
  el.className =
    isError
      ? "notice error"
      : "notice";


  el.textContent = text;
}




async function login(
  email,
  password
) {
  const res =
    await fetch(
      `${cfg.url}/auth/v1/token?grant_type=password`,
      {
        method: "POST",


        headers: {
          apikey:
            cfg.publishableKey,


          "Content-Type":
            "application/json"
        },


        body:
          JSON.stringify({
            email,
            password
          })
      }
    );


  const body =
    await res.json();


  if (!res.ok) {
    throw new Error(
      body.msg ||
      "Could not sign in."
    );
  }


  token =
    body.access_token;


  sessionStorage.setItem(
    "dts_token",
    token
  );
}




async function fetchTable(
  table,
  query = ""
) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/${table}${query}`,
      {
        headers: headers()
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }


  return res.json();
}




async function loadProperties() {
  const properties =
    await fetchTable(
      "properties",
      "?select=id,name,cleaning_fee,pet_fee,max_dogs,lease_defaults&order=name"
    );


  currentProperties =
    properties;


  const propertyOptions =
    `<option value="">
      Choose property
    </option>` +


    properties
      .map(
        property => `
          <option value="${property.id}">
            ${property.name}
          </option>
        `
      )
      .join("");


  manualProperty.innerHTML =
    propertyOptions;


  rateProperty.innerHTML =
    propertyOptions;


  if (pricingCalendarProperty) {
    const selectedProperty =
      pricingCalendarProperty.value;


    pricingCalendarProperty.innerHTML =
      properties
        .map(
          property => `
            <option value="${property.id}">
              ${property.name}
            </option>
          `
        )
        .join("");


    if (
      selectedProperty &&
      properties.some(
        property =>
          property.id === selectedProperty
      )
    ) {
      pricingCalendarProperty.value =
        selectedProperty;
    }
  }


  if (photoProperty) {
    const existing =
      photoProperty.value;

    photoProperty.innerHTML =
      propertyOptions;

    if (existing) {
      photoProperty.value =
        existing;
    }
  }


  return properties;
}






async function updateProperty(
  id,
  changes
) {
  const res =
    await fetch(
      "/api/update-property-settings",
      {
        method: "POST",
        headers: headers(),
        body:
          JSON.stringify({
            id,
            changes
          })
      }
    );


  if (!res.ok) {
    const errorBody =
      await res.json().catch(
        () => ({})
      );

    throw new Error(
      errorBody.error ||
      "Could not save property settings."
    );
  }


  return res.json();
}




async function loadReservations() {
  const [
    reservations,
    properties
  ] =
    await Promise.all([
      fetchTable(
        "reservations",
        "?select=*&order=created_at.desc"
      ),


      fetchTable(
        "properties",
        "?select=id,name,cleaning_fee,pet_fee,max_dogs,lease_defaults"
      )
    ]);


  currentProperties =
    properties;


  // Keep every property selector in sync with the latest property list.
  // This is especially important for the Photos view because refresh()
  // reloads properties as part of the reservation query.
  const refreshedPropertyOptions =
    `<option value="">
      Choose property
    </option>` +
    properties
      .map(
        property => `
          <option value="${property.id}">
            ${property.name}
          </option>
        `
      )
      .join("");

  if (photoProperty) {
    const selectedPhotoProperty =
      photoProperty.value;

    photoProperty.innerHTML =
      refreshedPropertyOptions;

    if (selectedPhotoProperty) {
      photoProperty.value =
        selectedPhotoProperty;
    }
  }


  const propertyMap =
    Object.fromEntries(
      properties.map(
        property => [
          property.id,
          property.name
        ]
      )
    );


  currentReservations =
    reservations.map(
      reservation => ({
        ...reservation,


        property_name:
          propertyMap[
            reservation.property_id
          ] ||
          "Property"
      })
    );


  return currentReservations;
}




async function loadCleanings() {
  const cleanings =
    await fetchTable(
      "cleaning_assignments",
      "?select=*&order=checkout_date.asc"
    );


  const propertyMap =
    Object.fromEntries(
      currentProperties.map(
        property => [
          property.id,
          property.name
        ]
      )
    );


  const reservationMap =
    Object.fromEntries(
      currentReservations.map(
        reservation => [
          reservation.id,
          reservation
        ]
      )
    );


  currentCleanings =
    cleanings.map(
      cleaning => ({
        ...cleaning,


        property_name:
          propertyMap[
            cleaning.property_id
          ] ||
          "Property",


        reservation:
          reservationMap[
            cleaning.reservation_id
          ] ||
          null
      })
    );


  return currentCleanings;
}






async function loadRatePeriods() {
  const periods =
    await fetchTable(
      "rate_periods",
      "?select=*&order=start_date.asc"
    );


  const propertyMap =
    Object.fromEntries(
      currentProperties.map(
        property => [
          property.id,
          property.name
        ]
      )
    );


  currentRatePeriods =
    periods.map(
      period => ({
        ...period,
        property_name:
          propertyMap[
            period.property_id
          ] ||
          "Property"
      })
    );


  return currentRatePeriods;
}






async function loadPropertyPhotos() {
  currentPropertyPhotos =
    await fetchTable(
      "property_photos",
      "?select=*&order=sort_order.asc,created_at.asc"
    );

  return currentPropertyPhotos;
}


function photosForProperty(propertyId) {
  return currentPropertyPhotos
    .filter(
      photo =>
        photo.property_id ===
          propertyId
    )
    .slice()
    .sort(
      (a, b) =>
        Number(a.sort_order || 0) -
          Number(b.sort_order || 0) ||
        new Date(a.created_at) -
          new Date(b.created_at)
    );
}


function selectedPhotoPropertyId() {
  return photoProperty
    ? photoProperty.value
    : "";
}


function renderPhotoManager() {
  if (!photoGrid || !photoProperty) {
    return;
  }

  const propertyId =
    selectedPhotoPropertyId();

  if (!propertyId) {
    photoGrid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        Choose a property to manage its photos.
      </div>
    `;
    return;
  }

  const photos =
    photosForProperty(propertyId);

  if (!photos.length) {
    photoGrid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        No uploaded photos yet. The website will continue using its current fallback photo until you upload one here.
      </div>
    `;
    return;
  }

  photoGrid.innerHTML =
    photos
      .map(
        (photo, index) => `
          <article
            class="photo-card"
            data-photo-id="${photo.id}"
          >
            <img
              class="photo-card-image"
              src="${photo.public_url}"
              alt="Property photo"
            >

            <div class="photo-card-body">
              ${
                photo.is_primary
                  ? `<span class="photo-card-primary">MAIN PHOTO</span>`
                  : ""
              }

              <div class="meta">
                Photo ${index + 1} of ${photos.length}
              </div>

              <div class="photo-card-actions">
                ${
                  !photo.is_primary
                    ? `<button type="button" class="primary" data-photo-action="primary">Make main</button>`
                    : ""
                }

                <button
                  type="button"
                  data-photo-action="up"
                  ${index === 0 ? "disabled" : ""}
                >
                  ↑ Earlier
                </button>

                <button
                  type="button"
                  data-photo-action="down"
                  ${index === photos.length - 1 ? "disabled" : ""}
                >
                  ↓ Later
                </button>

                <button
                  type="button"
                  class="danger"
                  data-photo-action="delete"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        `
      )
      .join("");
}


async function patchPhoto(id, changes) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/property_photos?id=eq.${id}`,
      {
        method: "PATCH",
        headers:
          headers({
            Prefer: "return=minimal"
          }),
        body: JSON.stringify({
          ...changes,
          updated_at:
            new Date().toISOString()
        })
      }
    );

  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}


async function insertPhoto(data) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/property_photos`,
      {
        method: "POST",
        headers:
          headers({
            Prefer: "return=minimal"
          }),
        body:
          JSON.stringify(data)
      }
    );

  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}


async function removePhotoRow(id) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/property_photos?id=eq.${id}`,
      {
        method: "DELETE",
        headers:
          headers({
            Prefer: "return=minimal"
          })
      }
    );

  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}


function safePhotoFilename(name) {
  const ext =
    (name.split(".").pop() || "jpg")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") ||
    "jpg";

  const base =
    name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") ||
    "photo";

  return `${base}.${ext}`;
}


async function uploadPhotoFile(
  propertyId,
  file,
  sortOrder,
  isPrimary
) {
  const filename =
    `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safePhotoFilename(file.name)}`;

  const storagePath =
    `${propertyId}/${filename}`;

  const upload =
    await fetch(
      `${cfg.url}/storage/v1/object/property-photos/${storagePath}`,
      {
        method: "POST",
        headers: {
          apikey: cfg.publishableKey,
          Authorization: `Bearer ${token}`,
          "Content-Type":
            file.type ||
            "application/octet-stream",
          "x-upsert": "false"
        },
        body: file
      }
    );

  if (!upload.ok) {
    throw new Error(
      `Photo upload failed: ${await upload.text()}`
    );
  }

  const publicUrl =
    `${cfg.url}/storage/v1/object/public/property-photos/${storagePath}`;

  await insertPhoto({
    property_id: propertyId,
    storage_path: storagePath,
    public_url: publicUrl,
    sort_order: sortOrder,
    is_primary: isPrimary
  });
}


async function deleteStoredPhoto(photo) {
  try {
    await fetch(
      `${cfg.url}/storage/v1/object/property-photos/${photo.storage_path}`,
      {
        method: "DELETE",
        headers: {
          apikey: cfg.publishableKey,
          Authorization: `Bearer ${token}`
        }
      }
    );
  } catch (_) {}

  await removePhotoRow(photo.id);
}


async function setPrimaryPhoto(photo) {
  const propertyPhotos =
    photosForProperty(
      photo.property_id
    );

  for (const item of propertyPhotos) {
    if (
      item.is_primary &&
      item.id !== photo.id
    ) {
      await patchPhoto(
        item.id,
        { is_primary: false }
      );
    }
  }

  await patchPhoto(
    photo.id,
    { is_primary: true }
  );
}


async function movePhoto(photo, direction) {
  const photos =
    photosForProperty(
      photo.property_id
    );

  const index =
    photos.findIndex(
      item => item.id === photo.id
    );

  const swapIndex =
    direction === "up"
      ? index - 1
      : index + 1;

  if (
    index < 0 ||
    swapIndex < 0 ||
    swapIndex >= photos.length
  ) {
    return;
  }

  const other =
    photos[swapIndex];

  await patchPhoto(
    photo.id,
    { sort_order: swapIndex }
  );

  await patchPhoto(
    other.id,
    { sort_order: index }
  );
}



function escapeDocumentText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


function safeDocumentFilename(name) {
  const ext = (name.split(".").pop() || "file")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "") || "file";
  const base = name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "document";

  return `${base}.${ext}`;
}


async function loadReservationDocuments() {
  try {
    currentReservationDocuments = await fetchTable(
      "reservation_documents",
      "?select=*&order=uploaded_at.desc"
    );
  } catch (error) {
    console.warn("Reservation documents could not be loaded:", error);
    currentReservationDocuments = [];
  }

  return currentReservationDocuments;
}


function documentsForReservation(reservationId) {
  return currentReservationDocuments.filter(
    document => document.reservation_id === reservationId
  );
}


async function uploadReservationDocument(
  reservationId,
  file,
  label,
  description
) {
  if (!file) {
    throw new Error("Choose a document to upload.");
  }

  if (!label.trim()) {
    throw new Error("Enter a label for the document.");
  }

  if (file.size > 20 * 1024 * 1024) {
    throw new Error("Documents must be 20 MB or smaller.");
  }

  const filename =
    `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeDocumentFilename(file.name)}`;
  const storagePath = `${reservationId}/${filename}`;
  const uploadedAt = new Date().toISOString();

  const upload = await fetch(
    `${cfg.url}/storage/v1/object/reservation-documents/${storagePath}`,
    {
      method: "POST",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "false"
      },
      body: file
    }
  );

  if (!upload.ok) {
    throw new Error(`Document upload failed: ${await upload.text()}`);
  }

  const insert = await fetch(
    `${cfg.url}/rest/v1/reservation_documents`,
    {
      method: "POST",
      headers: headers({ Prefer: "return=minimal" }),
      body: JSON.stringify({
        reservation_id: reservationId,
        label: label.trim(),
        description: description.trim() || null,
        original_name: file.name,
        storage_path: storagePath,
        mime_type: file.type || "application/octet-stream",
        file_size: file.size,
        uploaded_at: uploadedAt
      })
    }
  );

  if (!insert.ok) {
    await fetch(
      `${cfg.url}/storage/v1/object/reservation-documents/${storagePath}`,
      {
        method: "DELETE",
        headers: {
          apikey: cfg.publishableKey,
          Authorization: `Bearer ${token}`
        }
      }
    );
    throw new Error(`Document details could not be saved: ${await insert.text()}`);
  }
}


async function openReservationDocument(document) {
  const response = await fetch(
    `${cfg.url}/storage/v1/object/sign/reservation-documents/${document.storage_path}`,
    {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ expiresIn: 300 })
    }
  );

  if (!response.ok) {
    throw new Error(`Document could not be opened: ${await response.text()}`);
  }

  const result = await response.json();
  const signedUrl = result.signedURL || result.signedUrl;

  if (!signedUrl) {
    throw new Error("Document link could not be created.");
  }

  window.open(
    signedUrl.startsWith("http") ? signedUrl : `${cfg.url}${signedUrl}`,
    "_blank",
    "noopener"
  );
}


async function deleteReservationDocument(document) {
  const storageDelete = await fetch(
    `${cfg.url}/storage/v1/object/reservation-documents/${document.storage_path}`,
    {
      method: "DELETE",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!storageDelete.ok && storageDelete.status !== 404) {
    throw new Error(`Document file could not be deleted: ${await storageDelete.text()}`);
  }

  const rowDelete = await fetch(
    `${cfg.url}/rest/v1/reservation_documents?id=eq.${encodeURIComponent(document.id)}`,
    {
      method: "DELETE",
      headers: headers({ Prefer: "return=minimal" })
    }
  );

  if (!rowDelete.ok) {
    throw new Error(`Document record could not be deleted: ${await rowDelete.text()}`);
  }
}



async function loadLeases() {
  currentLeases =
    await fetchTable(
      "leases",
      "?select=*&order=created_at.desc"
    );

  return currentLeases;
}


function leaseForReservation(
  reservationId
) {
  return currentLeases.find(
    lease =>
      lease.reservation_id ===
      reservationId
  ) || null;
}


async function createLeaseForReservation(
  reservation
) {
  const existing =
    leaseForReservation(
      reservation.id
    );

  if (existing) {
    throw new Error(
      "A lease already exists for this reservation."
    );
  }

  const controller =
    new AbortController();

  const timeout =
    setTimeout(
      () => controller.abort(),
      15000
    );

  let response;

  try {
    response =
      await fetch(
        "/api/create-lease",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${token}`
          },
          body:
            JSON.stringify({
              reservation_id:
                reservation.id
            }),
          signal:
            controller.signal
        }
      );
  } catch (error) {
    if (
      error.name ===
      "AbortError"
    ) {
      throw new Error(
        "The lease request timed out. The server did not respond."
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }

  let body = {};

  try {
    body =
      await response.json();
  } catch (_) {}

  if (!response.ok) {
    throw new Error(
      body.error ||
      body.message ||
      `Lease server error (${response.status}).`
    );
  }

  return body;
}


async function prepareOwnerLeaseSignature(
  reservation,
  lease
) {
  if (!reservation || !lease) {
    throw new Error(
      "Reservation or lease could not be found."
    );
  }

  const response =
    await fetch(
      "/api/owner-lease-ready",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
          Authorization:
            `Bearer ${token}`
        },
        body:
          JSON.stringify({
            reservation_id:
              reservation.id,
            lease_id:
              lease.id
          })
      }
    );

  let body = {};

  try {
    body =
      await response.json();
  } catch (_) {}

  if (!response.ok) {
    throw new Error(
      body.error ||
      body.message ||
      `Owner signing error (${response.status}).`
    );
  }

  return body;
}


async function loadPayments() {
  currentPayments =
    await fetchTable(
      "payments",
      "?select=*&order=received_at.asc"
    );


  return currentPayments;
}




async function loadPaymentSchedule() {
  currentPaymentSchedule =
    await fetchTable(
      "payment_schedule",
      "?select=*&order=due_date.asc"
    );


  return currentPaymentSchedule;
}




async function createPaymentScheduleItem(
  data
) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/payment_schedule`,
      {
        method: "POST",
        headers:
          headers({
            Prefer:
              "return=minimal"
          }),
        body:
          JSON.stringify(data)
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}




async function updatePaymentScheduleItem(
  id,
  changes
) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/payment_schedule?id=eq.${id}`,
      {
        method: "PATCH",
        headers:
          headers({
            Prefer:
              "return=minimal"
          }),
        body:
          JSON.stringify({
            ...changes,
            updated_at:
              new Date().toISOString()
          })
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}




async function deletePaymentScheduleItem(
  id
) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/payment_schedule?id=eq.${id}`,
      {
        method: "DELETE",
        headers:
          headers({
            Prefer:
              "return=minimal"
          })
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}




function wholeDollarRate(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Enter a valid whole-dollar rental rate.");
  }

  return Math.round(amount);
}



async function ownerMutation(
  action,
  payload = {}
) {
  const res =
    await fetch(
      "/api/send-email",
      {
        method: "POST",
        headers: headers(),
        body:
          JSON.stringify({
            action,
            ...payload
          })
      }
    );

  const response =
    await res.json().catch(
      () => ({})
    );

  if (!res.ok) {
    throw new Error(
      response.error ||
      "The Owner Portal could not save this change."
    );
  }

  return response;
}



async function createRatePeriod(
  data
) {
  return ownerMutation(
    "create-rate-period",
    { data }
  );
}



async function updateRatePeriod(
  id,
  changes
) {
  return ownerMutation(
    "update-rate-period",
    {
      id,
      changes
    }
  );
}



async function deleteRatePeriod(
  id
) {
  return ownerMutation(
    "delete-rate-period",
    { id }
  );
}




async function updateReservation(
  id,
  changes
) {
  return ownerMutation(
    "update-reservation",
    {
      id,
      changes
    }
  );
}




async function sendReservationApprovalEmail(
  reservation
) {
  if (!reservation?.guest_email) {
    throw new Error(
      "Enter and save a guest email before sending the approval email."
    );
  }

  if (!reservation.hold_expires_at) {
    throw new Error(
      "This reservation does not have an active payment hold."
    );
  }

  const checkoutResponse = await fetch(
    "/api/create-checkout-session",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        reservationId: reservation.id
      })
    }
  );

  let checkout = {};

  try {
    checkout = await checkoutResponse.json();
  } catch (_) {}

  if (!checkoutResponse.ok || !checkout.url) {
    throw new Error(
      checkout.error ||
      "Could not create the payment link."
    );
  }

  const emailResponse = await fetch(
    "/api/reservation-approved",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        to: reservation.guest_email,
        guestName: reservation.guest_name,
        propertyName:
          reservation.property_name ||
          "Down the Shore",
        arrivalDate: reservation.arrival_date,
        departureDate: reservation.departure_date,
        holdExpiresAt: reservation.hold_expires_at,
        paymentUrl: checkout.url
      })
    }
  );

  let emailResult = {};

  try {
    emailResult = await emailResponse.json();
  } catch (_) {}

  if (!emailResponse.ok) {
    throw new Error(
      emailResult.error ||
      "The approval email could not be sent."
    );
  }

  return emailResult;
}




async function createReservation(
  data
) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/reservations`,
      {
        method: "POST",


        headers:
          headers({
            Prefer:
              "return=minimal"
          }),


        body:
          JSON.stringify(data)
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}




async function updateCleaning(
  id,
  changes
) {
  const res =
    await fetch(
      `${cfg.url}/rest/v1/cleaning_assignments?id=eq.${id}`,
      {
        method: "PATCH",


        headers:
          headers({
            Prefer:
              "return=minimal"
          }),


        body:
          JSON.stringify({
            ...changes,
            updated_at:
              new Date().toISOString()
          })
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }
}







async function sendCleaningAssignmentEmailForReservation(
  reservationId
) {
  const reservation =
    currentReservations.find(
      item =>
        String(item.id) ===
        String(reservationId)
    );

  if (!reservation) {
    throw new Error(
      "Reservation could not be found for the cleaning email."
    );
  }

  let cleaning = null;

  for (
    let attempt = 0;
    attempt < 10;
    attempt++
  ) {
    const cleanings =
      await fetchTable(
        "cleaning_assignments",
        `?reservation_id=eq.${encodeURIComponent(
          reservationId
        )}&select=*&limit=1`
      );

    cleaning =
      cleanings[0] || null;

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
    throw new Error(
      "No cleaning assignment was found for this reservation."
    );
  }

  if (!cleaning.cleaner_email) {
    throw new Error(
      "The cleaning assignment does not have a cleaner email."
    );
  }

  if (!cleaning.confirmation_token) {
    throw new Error(
      "The cleaning assignment does not have a confirmation token."
    );
  }

  const property =
    currentProperties.find(
      item =>
        String(item.id) ===
        String(reservation.property_id)
    );

  const response =
    await fetch(
      "/api/cleaning-assigned",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify({
            reservationId
          })
      }
    );

  let body = {};

  try {
    body =
      await response.json();
  } catch (_) {}

  if (!response.ok) {
    throw new Error(
      body.error ||
      "The cleaner confirmation email could not be sent."
    );
  }

  return body;
}


async function addPayment(
  id,
  amount,
  method,
  receivedDate
) {
  const receivedAt =
    receivedDate
      ? new Date(
          `${receivedDate}T12:00:00`
        ).toISOString()
      : new Date().toISOString();


  const reservation =
    currentReservations.find(
      item => item.id === id
    );


  if (!reservation) {
    throw new Error(
      "Reservation not found."
    );
  }


  const numericAmount =
    Number(amount);


  const alreadyPaid =
    paymentsForReservation(id)
      .reduce(
        (
          total,
          payment
        ) =>
          total +
          Number(
            payment.amount ||
            0
          ),
        0
      );


  const totalDue =
    Number(
      reservation.amount_due ||
      0
    );


  const balanceBefore =
    Math.max(
      0,
      totalDue -
      alreadyPaid
    );


  if (
    numericAmount >
    balanceBefore &&
    balanceBefore > 0
  ) {
    throw new Error(
      `That payment is larger than the remaining balance of ${formatMoney(balanceBefore)}.`
    );
  }


  const res =
    await fetch(
      `${cfg.url}/rest/v1/payments`,
      {
        method: "POST",
        headers:
          headers({
            Prefer:
              "return=minimal"
          }),
        body:
          JSON.stringify({
            reservation_id:
              id,
            amount:
              numericAmount,
            payment_method:
              method,
            received_at:
              receivedAt
          })
      }
    );


  if (!res.ok) {
    throw new Error(
      await res.text()
    );
  }


  const paidAfter =
    alreadyPaid +
    numericAmount;


  const balanceAfter =
    Math.max(
      0,
      totalDue -
      paidAfter
    );


  await updateReservation(
    id,
    {
      payment_status:
        balanceAfter <= 0
          ? "paid"
          : "partial",
      payment_method:
        method,
      amount_received:
        paidAfter,
      payment_received_at:
        receivedAt,
      hold_expires_at:
        paidAfter > 0
          ? null
          : reservation.hold_expires_at,
      status:
        paidAfter > 0
          ? "booked"
          : reservation.status
    }
  );


  /*
    The cleaner is contacted only after the first payment is confirmed.
    The API prevents a second email if later installments are recorded.
  */
  if (
    alreadyPaid <= 0 &&
    paidAfter > 0
  ) {
    try {
      await sendCleaningAssignmentEmailForReservation(
        id
      );
    } catch (error) {
      console.error(
        "Cleaner assignment email error:",
        error
      );

      window.alert(
        `Payment was recorded, but the cleaner email could not be sent: ${error.message}`
      );
    }
  }

  const lease =
    leaseForReservation(id);

  if (
    paidAfter > 0 &&
    lease &&
    (
      lease.status ===
        "awaiting_payment" ||
      lease.status ===
        "awaiting_owner_signature"
    )
  ) {
    try {
      await prepareOwnerLeaseSignature(
        reservation,
        lease
      );
    } catch (error) {
      console.warn(
        "Owner signature notification could not be prepared:",
        error
      );
    }
  }
}




async function updateManualPayment(
  paymentId,
  reservationId,
  amount,
  method,
  receivedDate
) {
  const reservation = currentReservations.find(
    item => item.id === reservationId
  );
  const payment = currentPayments.find(
    item => String(item.id) === String(paymentId)
  );

  if (!reservation || !payment) {
    throw new Error("Payment could not be found.");
  }

  const numericAmount = Number(amount);

  if (!numericAmount || numericAmount <= 0) {
    throw new Error("Enter a valid payment amount.");
  }

  if (!receivedDate) {
    throw new Error("Choose the date the payment was received.");
  }

  const otherPaymentsTotal = paymentsForReservation(reservationId)
    .filter(item => String(item.id) !== String(paymentId))
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );
  const totalDue = Number(reservation.amount_due || 0);

  if (
    totalDue > 0 &&
    otherPaymentsTotal + numericAmount > totalDue + 0.001
  ) {
    throw new Error(
      `That change would exceed the reservation total of ${formatMoney(totalDue)}.`
    );
  }

  const receivedAt =
    new Date(`${receivedDate}T12:00:00`).toISOString();
  const response = await fetch(
    `${cfg.url}/rest/v1/payments?id=eq.${encodeURIComponent(paymentId)}`,
    {
      method: "PATCH",
      headers: headers({ Prefer: "return=minimal" }),
      body: JSON.stringify({
        amount: numericAmount,
        payment_method: method,
        received_at: receivedAt
      })
    }
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  await loadPayments();

  const reservationPayments = paymentsForReservation(reservationId);
  const paidAfter = reservationPayments.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );
  const latestPayment = reservationPayments
    .slice()
    .sort(
      (a, b) =>
        new Date(b.received_at) - new Date(a.received_at)
    )[0];

  await updateReservation(
    reservationId,
    {
      amount_received: paidAfter,
      payment_status:
        paidAfter >= totalDue && totalDue > 0
          ? "paid"
          : "partial",
      payment_method: latestPayment?.payment_method || method,
      payment_received_at: latestPayment?.received_at || receivedAt
    }
  );
}



function formatDate(value) {
  if (!value) {
    return "";
  }


  return new Date(
    `${value}T12:00:00`
  ).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric"
    }
  );
}




function formatMoney(value) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "";
  }


  return Number(
    value
  ).toLocaleString(
    "en-US",
    {
      style:
        "currency",


      currency:
        "USD"
    }
  );
}




function parseDate(value) {
  return new Date(
    `${value}T12:00:00`
  );
}




function isSaturday(value) {
  return (
    parseDate(value).getDay() === 6
  );
}




function nightsBetween(
  startDate,
  endDate
) {
  const millisecondsPerDay =
    24 * 60 * 60 * 1000;


  return Math.round(
    (
      parseDate(endDate) -
      parseDate(startDate)
    ) /
    millisecondsPerDay
  );
}




function validateRateDates(
  stayRule,
  startDate,
  endDate
) {
  if (
    !startDate ||
    !endDate ||
    parseDate(endDate) <=
      parseDate(startDate)
  ) {
    throw new Error(
      "End date must be after start date."
    );
  }


  if (
    stayRule ===
    "weekly"
  ) {
    if (
      !isSaturday(startDate) ||
      !isSaturday(endDate)
    ) {
      throw new Error(
        "Weekly-only periods must run Saturday to Saturday."
      );
    }


    if (
      nightsBetween(
        startDate,
        endDate
      ) !== 7
    ) {
      throw new Error(
        "Weekly-only periods must be exactly 7 nights."
      );
    }
  }
}




function isoDate(date) {
  const year =
    date.getFullYear();


  const month =
    String(
      date.getMonth() + 1
    ).padStart(2, "0");


  const day =
    String(
      date.getDate()
    ).padStart(2, "0");


  return `${year}-${month}-${day}`;
}




function reservationCalendarStatus(
  reservation
) {
  if (
    reservation.status ===
    "pending_payment"
  ) {
    if (
      reservation.hold_expires_at &&
      new Date(
        reservation.hold_expires_at
      ) <= new Date()
    ) {
      return null;
    }


    return "pending_payment";
  }


  if (
    reservation.status ===
    "pending" ||
    reservation.status ===
    "requested"
  ) {
    return "pending";
  }


  if (
    reservation.status ===
    "booked"
  ) {
    return "booked";
  }


  if (
    reservation.status ===
    "waitlisted"
  ) {
    return "waitlisted";
  }


  return null;
}




function reservationTouchesDate(
  reservation,
  dateString
) {
  const arrival =
    parseDate(
      reservation.arrival_date
    );


  const departure =
    parseDate(
      reservation.departure_date
    );


  const date =
    parseDate(
      dateString
    );


  return (
    date >= arrival &&
    date < departure
  );
}




function calendarItemsForDay(
  propertyId,
  dateString
) {
  return currentReservations
    .filter(
      reservation =>
        reservation.property_id ===
          propertyId &&


        reservationCalendarStatus(
          reservation
        ) &&


        reservationTouchesDate(
          reservation,
          dateString
        )
    )
    .map(
            reservation => ({
        reservation,


        status:
          reservationCalendarStatus(
            reservation
          )
      })
    );
}




function cleanerIsConfirmed(
  reservation
) {
  return currentCleanings.some(
    cleaning =>
      cleaning.reservation_id ===
        reservation.id &&


      (
        cleaning.status ===
          "confirmed" ||
        cleaning.status ===
          "completed"
      )
  );
}




function calendarItemLabel(
  reservation,
  status
) {
  const name =
    reservation.guest_name ||
    "Guest";


  if (
    status ===
    "pending_payment"
  ) {
    return `${name} · hold`;
  }


  if (
    status ===
    "waitlisted"
  ) {
    return `${name} · waitlist`;
  }


  if (
    status ===
    "pending"
  ) {
    return `${name} · request`;
  }


  if (
    status ===
      "booked" &&
    cleanerIsConfirmed(
      reservation
    )
  ) {
    return `${name} 🧹`;
  }


  return name;
}






function paymentDueItemsForDay(
  propertyId,
  dateString
) {
  const reservationMap =
    Object.fromEntries(
      currentReservations.map(
        reservation => [
          reservation.id,
          reservation
        ]
      )
    );


  return currentPaymentSchedule
    .filter(
      item => {
        const reservation =
          reservationMap[
            item.reservation_id
          ];


        if (
          !reservation ||
          reservation.property_id !==
            propertyId ||
          !activeReservation(
            reservation
          ) ||
          item.due_date !==
            dateString
        ) {
          return false;
        }


        const allocation =
          scheduleAllocations(
            reservation
          ).find(
            scheduled =>
              scheduled.id ===
              item.id
          );


        return (
          allocation &&
          allocation.remaining > 0
        );
      }
    )
    .map(
      item => ({
        schedule:
          item,
        reservation:
          reservationMap[
            item.reservation_id
          ]
      })
    );
}




function renderPropertyCalendar(
  property,
  viewDate = calendarDate
) {
  const year =
    viewDate.getFullYear();


  const month =
    viewDate.getMonth();


  const firstDay =
    new Date(
      year,
      month,
      1
    );


  const daysInMonth =
    new Date(
      year,
      month + 1,
      0
    ).getDate();


  let cells = "";


  for (
    let blank = 0;
    blank <
      firstDay.getDay();
    blank++
  ) {
    cells += `
      <div
        class="owner-calendar-day blank"
      ></div>
    `;
  }


  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {
    const date =
      new Date(
        year,
        month,
        day
      );


    const dateString =
      isoDate(date);


    const items =
      calendarItemsForDay(
        property.id,
        dateString
      );


    const paymentItems =
      paymentDueItemsForDay(
        property.id,
        dateString
      );


    const itemHtml =
      items
        .map(
          item => `
            <span
              class="owner-calendar-item ${item.status}"
              title="${item.reservation.guest_name || "Guest"} · ${formatDate(item.reservation.arrival_date)} – ${formatDate(item.reservation.departure_date)}"
            >
              ${calendarItemLabel(
                item.reservation,
                item.status
              )}
            </span>
          `
        )
        .join("") +


      paymentItems
        .map(
          item => `
            <span
              class="owner-calendar-item payment_due"
              title="${item.reservation.guest_name || "Guest"} · ${item.schedule.label || "Payment"}"
            >
              💵 ${item.reservation.guest_name || "Guest"}
            </span>
          `
        )
        .join("");


    cells += `
      <div
        class="owner-calendar-day"
      >


        <div
          class="owner-calendar-date"
        >
          ${day}
        </div>


        ${itemHtml}


      </div>
    `;
  }


  return `
    <section
      class="calendar-property"
    >


      <h3>
        ${property.name}
      </h3>


      <div
        class="owner-calendar-grid"
      >


        <div class="owner-calendar-weekday">Sun</div>
        <div class="owner-calendar-weekday">Mon</div>
        <div class="owner-calendar-weekday">Tue</div>
        <div class="owner-calendar-weekday">Wed</div>
        <div class="owner-calendar-weekday">Thu</div>
        <div class="owner-calendar-weekday">Fri</div>
        <div class="owner-calendar-weekday">Sat</div>


        ${cells}


      </div>


    </section>
  `;
}




function renderOwnerCalendar() {
  const year = calendarDate.getFullYear();
  const monthTitle =
    calendarDate
      .toLocaleDateString(
        "en-US",
        {
          month:
            "long",


          year:
            "numeric"
        }
      );


  if (calendarJump) {
    calendarJump.value =
      `${year}-${String(calendarDate.getMonth() + 1).padStart(2, "0")}`;
  }

  if (calendarYearView) {
    calendarYearView.textContent =
      calendarViewMode === "year"
        ? "View one month"
        : "View full year";
  }

  if (calendarPrev && calendarNext) {
    calendarPrev.textContent =
      calendarViewMode === "year"
        ? "← Previous year"
        : "← Previous";
    calendarNext.textContent =
      calendarViewMode === "year"
        ? "Next year →"
        : "Next →";
  }

  if (calendarViewMode === "year") {
    ownerCalendar.innerHTML =
      Array.from(
        { length: 12 },
        (_, month) => {
          const viewDate = new Date(year, month, 1);
          const title = viewDate.toLocaleDateString(
            "en-US",
            { month: "long", year: "numeric" }
          );

          return `
            <section class="calendar-year-month">
              <h2>${title}</h2>
              ${currentProperties
                .map(property => renderPropertyCalendar(property, viewDate))
                .join("")}
            </section>
          `;
        }
      ).join("");
    return;
  }

  ownerCalendar.innerHTML = `
    <h2
      style="
        text-align:center;
        margin:0 0 22px;
        font-family:Georgia,serif;
        font-weight:400;
      "
    >
      ${monthTitle}
    </h2>


    ${currentProperties
      .map(property => renderPropertyCalendar(property, calendarDate))
      .join("")}
  `;
}




function cleaningCard(cleaning) {
  const reservation =
    cleaning.reservation;


  const guestName =
    reservation?.guest_name ||
    "Guest";


  const status =
    cleaning.status ||
    "waiting";


  const canEdit =
    status !== "cancelled" &&
    status !== "completed";


  return `
    <article
      class="cleaning-card ${status}"
      data-cleaning-id="${cleaning.id}"
    >


      <h3>
        ${cleaning.property_name}
      </h3>


      <div class="meta">
        Checkout:
        <strong>
          ${formatDate(cleaning.checkout_date)}
        </strong>


        <br>


        Guest:
        ${guestName}
      </div>


      <span class="cleaning-status">
        ${status.replaceAll("_", " ")}
      </span>


      ${
        status === "waiting"
          ? `
            <div class="cleaning-warning">
              Cleaner confirmation is still needed.
            </div>
          `
          : ""
      }


      ${
        status === "confirmed"
          ? `
            <div class="notice">
              Cleaner confirmed
              ${
                cleaning.confirmed_at
                  ? ` · ${new Date(cleaning.confirmed_at).toLocaleString()}`
                  : ""
              }
            </div>
          `
          : ""
      }


      ${
        status === "completed"
          ? `
            <div class="notice">
              Cleaning completed
              ${
                cleaning.completed_at
                  ? ` · ${new Date(cleaning.completed_at).toLocaleString()}`
                  : ""
              }
            </div>
          `
          : ""
      }


      ${
        cleaning.cleaner_name ||
        cleaning.cleaner_email
          ? `
            <div
              class="meta"
              style="margin-top:10px;"
            >
              Cleaner:
              ${cleaning.cleaner_name || ""}


              ${
                cleaning.cleaner_email
                  ? `<br>${cleaning.cleaner_email}`
                  : ""
              }
            </div>
          `
          : ""
      }


      ${
        canEdit
          ? `
            <div
              class="row"
              style="
                margin-top:12px;
                align-items:end;
              "
            >


              <label>
                Cleaner name
                <input
                  type="text"
                  value="${cleaning.cleaner_name || ""}"
                  data-cleaner-name
                >
              </label>


              <label>
                Cleaner email
                <input
                  type="email"
                  value="${cleaning.cleaner_email || ""}"
                  data-cleaner-email
                >
              </label>


              <button
                type="button"
                data-cleaning-action="save-cleaner"
              >
                Save cleaner
              </button>


              ${
                status === "waiting"
                  ? `
                    <button
                      type="button"
                      data-cleaning-action="confirm"
                    >
                      Mark confirmed
                    </button>
                  `
                  : ""
              }


              ${
                status === "confirmed"
                  ? `
                    <button
                      type="button"
                      data-cleaning-action="complete"
                    >
                      Mark completed
                    </button>
                  `
                  : ""
              }


            </div>
          `
          : ""
      }


    </article>
  `;
}




function renderCleaningDashboard() {
  const active =
    currentCleanings.filter(
      cleaning =>
        cleaning.status !==
        "cancelled"
    );


  if (!active.length) {
    cleaningList.innerHTML = `
      <div class="meta">
        No active cleaning assignments.
      </div>
    `;


    return;
  }


  cleaningList.innerHTML =
    active
      .map(cleaningCard)
      .join("");
}







function ratePeriodCard(period) {
  const property =
    currentProperties.find(
      item => item.id === period.property_id
    );

  const ruleLabel =
    period.blocked
      ? "Blocked dates"
      : period.stay_rule === "weekly"
        ? "Weekly"
        : period.stay_rule === "monthly"
          ? "Monthly"
          : "Nightly / flexible";

  const notes =
    period.notes
      ? `<div class="rate-summary-meta">${escapeDocumentText(period.notes)}</div>`
      : "";

  return `
    <article class="rate-summary-card" data-rate-id="${period.id}">
      <div>
        <div class="rate-summary-dates">${formatDate(period.start_date)} – ${formatDate(period.end_date)}</div>
        <div class="rate-summary-meta">${escapeDocumentText(property?.name || "Property")} · ${ruleLabel}${period.minimum_nights && !period.blocked ? ` · ${period.minimum_nights} night minimum` : ""}</div>
        ${notes}
      </div>
      <div class="rate-summary-price">${pricingPeriodLabel(period)}</div>
      <div class="rate-summary-actions">
        <button type="button" data-rate-action="edit">Edit</button>
        <button type="button" class="danger" data-rate-action="delete">Delete</button>
      </div>
    </article>
  `;
}




function propertySettingsCard(
  property
) {
  const leaseDefaults =
    property.lease_defaults &&
    typeof property.lease_defaults === "object" &&
    !Array.isArray(property.lease_defaults)
      ? property.lease_defaults
      : {};

  const checked = value =>
    value ? "checked" : "";

  return `
    <article
      class="property-settings-card"
      data-property-settings-id="${property.id}"
    >
      <div class="property-settings-grid">

        <div>
          <strong>${property.name}</strong>
        </div>

        <label class="full">
          Property address
          <input
            type="text"
            value="${escapeDocumentText(leaseDefaults.public_address ?? "")}"
            placeholder="Enter the full address guests should see"
            data-property-public-address
          >
        </label>

        <label class="full">
          Customer-facing description
          <textarea
            rows="5"
            placeholder="Describe this property for prospective guests"
            data-property-public-description
          >${escapeDocumentText(leaseDefaults.public_description ?? "")}</textarea>
        </label>

        <label>
          Cleaning fee
          <input
            type="number"
            min="0"
            step="0.01"
            value="${property.cleaning_fee ?? ""}"
            data-property-cleaning-fee
          >
        </label>

        <label>
          Pet fee per dog
          <input
            type="number"
            min="0"
            step="0.01"
            value="${property.pet_fee ?? ""}"
            data-property-pet-fee
          >
        </label>

        <label>
          Maximum dogs
          <input
            type="number"
            min="0"
            step="1"
            value="${property.max_dogs ?? 0}"
            data-property-max-dogs
          >
        </label>

        <label>
          Check-in time
          <input
            type="text"
            value="${leaseDefaults.check_in_time ?? "2:00 PM"}"
            data-property-check-in
          >
        </label>

        <label>
          Checkout time
          <input
            type="text"
            value="${leaseDefaults.check_out_time ?? "10:00 AM"}"
            data-property-check-out
          >
        </label>

        <label>
          Beach tags
          <input
            type="number"
            min="0"
            step="1"
            value="${leaseDefaults.beach_tags ?? 0}"
            data-property-beach-tags
          >
        </label>

        <label>
          Beach chairs
          <input
            type="number"
            min="0"
            step="1"
            value="${leaseDefaults.beach_chairs ?? 0}"
            data-property-beach-chairs
          >
        </label>

        <label>
          Lost beach tag charge
          <input
            type="number"
            min="0"
            step="0.01"
            value="${leaseDefaults.beach_tag_replacement_fee ?? 50}"
            data-property-beach-tag-fee
          >
        </label>

        <label class="full">
          Bed configuration
          <input
            type="text"
            value="${leaseDefaults.bed_configuration ?? ""}"
            placeholder="Example: 1 queen, 2 twins"
            data-property-bed-configuration
          >
        </label>

        <label class="full">
          Linens
          <textarea
            rows="3"
            data-property-linens
          >${leaseDefaults.linens_text ?? ""}</textarea>
        </label>

        <label class="rate-blocked-row">
          <input
            type="checkbox"
            data-property-washer-dryer
            ${checked(leaseDefaults.washer_dryer)}
          >
          Washer / dryer
        </label>

        <label class="rate-blocked-row">
          <input
            type="checkbox"
            data-property-internet
            ${checked(leaseDefaults.internet)}
          >
          Internet
        </label>

        <label class="rate-blocked-row">
          <input
            type="checkbox"
            data-property-smart-tv
            ${checked(leaseDefaults.smart_tv)}
          >
          Smart TV
        </label>

        <label class="rate-blocked-row">
          <input
            type="checkbox"
            data-property-coffee-pot
            ${checked(leaseDefaults.coffee_pot)}
          >
          Coffee pot
        </label>

        <label class="rate-blocked-row">
          <input
            type="checkbox"
            data-property-stocked-kitchen
            ${checked(leaseDefaults.fully_stocked_kitchen)}
          >
          Fully stocked kitchen
        </label>

      </div>

      <div
        class="row"
        style="margin-top:12px;"
      >
        <button
          type="button"
          data-property-settings-action="save"
        >
          Save property settings
        </button>
      </div>
    </article>
  `;
}



function renderPropertySettings() {
  if (!currentProperties.length) {
    propertySettingsList.innerHTML = `
      <div class="meta">
        No properties found.
      </div>
    `;
    return;
  }


  propertySettingsList.innerHTML =
    currentProperties
      .map(propertySettingsCard)
      .join("");
}





function rateEditorMode() {
  return ratePeriodForm?.elements.blocked?.checked
    ? "blocked"
    : rateStayRule?.value || "flexible";
}


function syncRateEditorFields() {
  const mode = rateEditorMode();

  ratePeriodForm
    ?.querySelectorAll("[data-rate-mode]")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.rateMode === mode
      );
    });

  ratePeriodForm
    ?.querySelectorAll("[data-rate-field]")
    .forEach(field => {
      const fieldName = field.dataset.rateField;
      field.hidden =
        fieldName !== mode &&
        !(fieldName === "minimum" && mode === "flexible");
    });

  const hint =
    document.getElementById("rateDateHint");

  if (hint) {
    hint.textContent =
      mode === "weekly"
        ? "Weekly prices must run Saturday to Saturday for exactly 7 nights."
        : mode === "monthly"
          ? "Choose the full date range this monthly price applies to."
          : mode === "blocked"
            ? "Guests will not be able to request these dates."
            : "Choose the date range, nightly price, and minimum number of nights.";
  }
}


function updateRateEditorSummary() {
  const summary =
    document.getElementById("rateEditorSummary");

  if (!summary || !ratePeriodForm) {
    return;
  }

  const form = new FormData(ratePeriodForm);
  const property =
    currentProperties.find(
      item => item.id === form.get("property_id")
    );
  const start = form.get("start_date");
  const end = form.get("end_date");
  const mode = rateEditorMode();

  if (!property || !start || !end) {
    summary.textContent =
      "Choose a property and dates to see a summary.";
    return;
  }

  let priceText = "";
  if (mode === "blocked") {
    priceText = "Blocked";
  } else if (mode === "weekly") {
    priceText =
      form.get("weekly_price")
        ? `${formatMoney(form.get("weekly_price"))} per week`
        : "Enter a weekly price";
  } else if (mode === "monthly") {
    priceText =
      form.get("monthly_price")
        ? `${formatMoney(form.get("monthly_price"))} per month`
        : "Enter a monthly price";
  } else {
    priceText =
      form.get("nightly_price")
        ? `${formatMoney(form.get("nightly_price"))} per night`
        : "Enter a nightly price";
  }

  summary.textContent =
    `${property.name} · ${formatDate(start)} – ${formatDate(end)} · ${priceText}`;
}


function resetRateEditor({
  keepProperty = true,
  keepDates = false
} = {}) {
  const propertyId =
    keepProperty
      ? (
          rateProperty?.value ||
          pricingCalendarProperty?.value ||
          ""
        )
      : "";
  const start =
    keepDates
      ? ratePeriodForm.elements.start_date.value
      : "";
  const end =
    keepDates
      ? ratePeriodForm.elements.end_date.value
      : "";

  currentRateEditId = "";
  ratePeriodForm.reset();
  rateStayRule.value = "flexible";
  ratePeriodForm.elements.blocked.checked = false;
  ratePeriodForm.elements.minimum_nights.value = "2";
  rateProperty.value = propertyId;
  ratePeriodForm.elements.start_date.value = start;
  ratePeriodForm.elements.end_date.value = end;

  const title = document.getElementById("rateEditorTitle");
  const save = document.getElementById("rateEditorSave");
  const cancel = document.getElementById("rateEditorCancel");

  if (title) title.textContent = "Add pricing";
  if (save) save.textContent = "Save new pricing";
  if (cancel) cancel.hidden = true;

  syncRateEditorFields();
  updateRateEditorSummary();
}


function loadRateIntoEditor(period) {
  if (!period || !ratePeriodForm) {
    return;
  }

  currentRateEditId = period.id;
  rateProperty.value = period.property_id || "";
  rateStayRule.value =
    period.stay_rule === "monthly"
      ? "monthly"
      : period.stay_rule === "weekly"
        ? "weekly"
        : "flexible";
  ratePeriodForm.elements.blocked.checked =
    Boolean(period.blocked);
  ratePeriodForm.elements.start_date.value =
    period.start_date || "";
  ratePeriodForm.elements.end_date.value =
    period.end_date || "";
  ratePeriodForm.elements.weekly_price.value =
    period.weekly_price ?? "";
  ratePeriodForm.elements.monthly_price.value =
    period.monthly_price ?? "";
  ratePeriodForm.elements.nightly_price.value =
    period.nightly_price ?? "";
  ratePeriodForm.elements.minimum_nights.value =
    period.minimum_nights || 1;
  ratePeriodForm.elements.notes.value =
    period.notes || "";

  if (pricingCalendarProperty) {
    pricingCalendarProperty.value =
      period.property_id || "";
  }

  const title = document.getElementById("rateEditorTitle");
  const save = document.getElementById("rateEditorSave");
  const cancel = document.getElementById("rateEditorCancel");

  if (title) title.textContent = "Edit saved pricing";
  if (save) save.textContent = "Save changes";
  if (cancel) cancel.hidden = false;

  syncRateEditorFields();
  updateRateEditorSummary();
  renderPricingCalendar();

  ratePeriodForm.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


function renderRatePeriods() {
  renderPricingCalendar();

  const selectedProperty =
    pricingCalendarProperty?.value ||
    currentProperties[0]?.id ||
    "";
  const showPast =
    document.getElementById("pricingShowPast")?.checked;
  const today = isoDate(new Date());

  const visiblePeriods =
    currentRatePeriods
      .filter(period =>
        (!selectedProperty ||
          period.property_id === selectedProperty) &&
        (showPast || period.end_date >= today)
      )
      .sort((a, b) =>
        String(a.start_date).localeCompare(String(b.start_date))
      );

  if (!visiblePeriods.length) {
    ratePeriodsList.innerHTML = `
      <div class="meta">
        No ${showPast ? "" : "current or future "}pricing is saved for this property.
      </div>
    `;
    return;
  }

  ratePeriodsList.innerHTML =
    visiblePeriods
      .map(ratePeriodCard)
      .join("");
}




function pricingPeriodForDate(
  propertyId,
  dateValue
) {
  return currentRatePeriods.find(
    period =>
      period.property_id === propertyId &&
      dateValue >= period.start_date &&
      dateValue < period.end_date
  );
}




function pricingPeriodLabel(period) {
  if (period.blocked) {
    return "Blocked";
  }


  if (
    period.stay_rule === "weekly" &&
    period.weekly_price != null
  ) {
    return `${formatMoney(period.weekly_price)}/week`;
  }


  if (
    period.stay_rule === "monthly" &&
    period.monthly_price != null
  ) {
    return `${formatMoney(period.monthly_price)}/month`;
  }


  if (period.nightly_price != null) {
    return `${formatMoney(period.nightly_price)}/night`;
  }


  return "Rate entered";
}




function renderPricingCalendar() {
  if (!pricingCalendar) {
    return;
  }


  const propertyId =
    pricingCalendarProperty?.value ||
    currentProperties[0]?.id ||
    "";


  if (!propertyId) {
    pricingCalendar.innerHTML = `
      <div class="empty-state">
        Add a property before setting rates.
      </div>
    `;
    return;
  }


  if (pricingCalendarProperty) {
    pricingCalendarProperty.value = propertyId;
  }


  const year = pricingCalendarDate.getFullYear();
  const month = pricingCalendarDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth =
    new Date(year, month + 1, 0).getDate();
  const monthValue =
    `${year}-${String(month + 1).padStart(2, "0")}`;


  if (pricingCalendarJump) {
    pricingCalendarJump.value = monthValue;
  }


  const weekdays =
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      .map(
        day => `
          <div class="pricing-calendar-weekday">${day}</div>
        `
      )
      .join("");


  const blanks =
    Array.from(
      { length: firstDay },
      () => `<div class="pricing-calendar-day empty"></div>`
    ).join("");


  const days =
    Array.from(
      { length: daysInMonth },
      (_, index) => {
        const day = index + 1;
        const dateValue =
          `${monthValue}-${String(day).padStart(2, "0")}`;
        const period =
          pricingPeriodForDate(
            propertyId,
            dateValue
          );


        return `
          <button
            type="button"
            class="pricing-calendar-day"
            data-pricing-date="${dateValue}"
            ${period ? `data-pricing-rate-id="${period.id}"` : ""}
          >
            <span class="pricing-calendar-day-number">${day}</span>
            ${
              period
                ? `
                    <span class="pricing-calendar-rate ${period.blocked ? "blocked" : ""}">
                      ${pricingPeriodLabel(period)}
                    </span>
                  `
                : `<span class="pricing-calendar-unpriced">No rate</span>`
            }
          </button>
        `;
      }
    ).join("");


  pricingCalendar.innerHTML = `
    <h3 class="pricing-calendar-title">
      ${pricingCalendarDate.toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" }
      )}
    </h3>
    <div class="pricing-calendar-scroll">
      <div class="pricing-calendar-grid">
        ${weekdays}${blanks}${days}
      </div>
    </div>
  `;
}






function paymentsForReservation(
  reservationId
) {
  return currentPayments.filter(
    payment =>
      payment.reservation_id ===
      reservationId
  );
}




function scheduleForReservation(
  reservationId
) {
  return currentPaymentSchedule
    .filter(
      item =>
        item.reservation_id ===
        reservationId
    )
    .sort(
      (a, b) =>
        parseDate(a.due_date) -
        parseDate(b.due_date)
    );
}




function paymentTotals(
  reservation
) {
  const totalDue =
    Number(
      reservation.amount_due ||
      0
    );


  const paid =
    paymentsForReservation(
      reservation.id
    )
      .reduce(
        (
          total,
          payment
        ) =>
          total +
          Number(
            payment.amount ||
            0
          ),
        0
      );


  const roundedTotal =
    Math.round(
      totalDue * 100
    ) / 100;

  const roundedPaid =
    Math.round(
      paid * 100
    ) / 100;

  const roundedBalance =
    Math.max(
      0,
      Math.round(
        (
          roundedTotal -
          roundedPaid
        ) *
        100
      ) /
      100
    );

  return {
    totalDue:
      roundedTotal,
    paid:
      roundedPaid,
    balance:
      roundedBalance
  };
}




function scheduleAllocations(
  reservation
) {
  const totals =
    paymentTotals(
      reservation
    );

  // When the schedule exactly covers the outstanding balance, its
  // installments are unpaid future obligations. Earlier payments
  // (for example, a deposit logged before scheduling the final
  // balance) must not be applied to them a second time.
  const scheduled =
    Math.round(
      scheduledTotal(reservation.id) * 100
    ) / 100;

  let remainingPaid =
    Math.abs(scheduled - totals.balance) < 0.01
      ? 0
      : totals.paid;


  const today =
    new Date();


  today.setHours(
    0,
    0,
    0,
    0
  );


  return scheduleForReservation(
    reservation.id
  ).map(
    item => {
      const due =
        Number(
          item.amount_due ||
          0
        );


      const applied =
        Math.min(
          remainingPaid,
          due
        );


      remainingPaid =
        Math.max(
          0,
          remainingPaid -
          applied
        );


      const remaining =
        Math.max(
          0,
          due -
          applied
        );


      let status =
        "upcoming";


      if (remaining <= 0) {
        status =
          "paid";
      } else if (applied > 0) {
        status =
          "partial";
      } else if (
        parseDate(
          item.due_date
        ) <= today
      ) {
        status =
          "due";
      }


      return {
        ...item,
        applied,
        remaining,
        status
      };
    }
  );
}






function scheduledTotal(
  reservationId
) {
  return scheduleForReservation(
    reservationId
  ).reduce(
    (
      total,
      item
    ) =>
      total +
      Number(
        item.amount_due ||
        0
      ),
    0
  );
}




function unscheduledAmount(
  reservation
) {
  return Math.max(
    0,
    Number(
      reservation.amount_due ||
      0
    ) -
    scheduledTotal(
      reservation.id
    )
  );
}




function visibleScheduledTotal(
  card
) {
  return Array.from(
    card.querySelectorAll(
      "[data-payment-due-amount]"
    )
  ).reduce(
    (
      total,
      input
    ) =>
      total +
      Number(
        input.value ||
        0
      ),
    0
  );
}




function refreshScheduleArithmetic(
  card
) {
  if (!card) {
    return;
  }


  const reservationId =
    card.dataset.id;


  const reservation =
    currentReservations.find(
      item =>
        item.id ===
        reservationId
    );


  if (!reservation) {
    return;
  }


  const totalDue =
    Number(
      reservation.amount_due ||
      0
    );


  const scheduled =
    visibleScheduledTotal(
      card
    );


  const remaining =
    totalDue -
    scheduled;


  const scheduledEl =
    card.querySelector(
      "[data-scheduled-total]"
    );


  const unscheduledEl =
    card.querySelector(
      "[data-unscheduled-total]"
    );


  const warningEl =
    card.querySelector(
      "[data-schedule-warning]"
    );


  if (scheduledEl) {
    scheduledEl.textContent =
      formatMoney(
        scheduled
      );
  }


  if (unscheduledEl) {
    unscheduledEl.textContent =
      formatMoney(
        Math.max(
          0,
          remaining
        )
      );
  }


  if (warningEl) {
    if (remaining < 0) {
      warningEl.textContent =
        `Scheduled payments exceed the reservation total by ${formatMoney(Math.abs(remaining))}.`;
    } else if (remaining === 0) {
      warningEl.textContent =
        "Payment schedule matches the reservation total.";
    } else {
      warningEl.textContent =
        `${formatMoney(remaining)} still needs to be scheduled.`;
    }
  }


  const useRemaining =
    card.querySelector(
      "[data-use-remaining]"
    );


  if (useRemaining) {
    useRemaining.disabled =
      remaining <= 0;
  }
}




function paymentHistoryRowMarkup(
  payment,
  reservation
) {
  const method = payment.payment_method || "zelle";
  const receivedDate = payment.received_at
    ? isoDate(new Date(payment.received_at))
    : isoDate(new Date());

  return `
    <div
      class="payment-history-row"
      data-payment-id="${payment.id}"
      data-payment-reservation-id="${reservation.id}"
    >
      <label>
        Amount
        <input
          type="number"
          step="0.01"
          min="0.01"
          value="${Number(payment.amount || 0).toFixed(2)}"
          data-payment-history-amount
        >
      </label>

      <label>
        Method
        <select data-payment-history-method>
          <option value="zelle" ${method === "zelle" ? "selected" : ""}>Zelle</option>
          <option value="venmo" ${method === "venmo" ? "selected" : ""}>Venmo</option>
          <option value="credit_card" ${method === "credit_card" ? "selected" : ""}>Credit card</option>
          <option value="check" ${method === "check" ? "selected" : ""}>Check</option>
        </select>
      </label>

      <label class="payment-history-date">
        Payment received date
        <input
          type="date"
          value="${receivedDate}"
          data-payment-history-date
        >
      </label>

      <button
        type="button"
        class="payment-history-save"
        data-payment-history-action="save"
      >
        Save changes
      </button>
    </div>
  `;
}



function paymentScheduleMarkup(
  reservation
) {
  const schedule =
    scheduleAllocations(
      reservation
    );


  const history =
    paymentsForReservation(
      reservation.id
    )
      .slice()
      .sort(
        (a, b) =>
          new Date(
            b.received_at
          ) -
          new Date(
            a.received_at
          )
      );


  const scheduled =
    scheduledTotal(
      reservation.id
    );


  const totals =
    paymentTotals(
      reservation
    );


  const unscheduled =
    totals.balance <= 0
      ? 0
      : Math.max(
          0,
          totals.balance -
          scheduled
        );


  if (
    totals.balance <= 0
  ) {
    return `
      <div
        class="payment-history"
        style="margin-top:14px;"
      >
        <h3>
          Payment history
        </h3>

        <div class="payment-history-list">
          ${
            history.length
              ? history
                  .map(
                    payment =>
                      paymentHistoryRowMarkup(payment, reservation)
                  )
                  .join("")
              : `
                <div class="meta">
                  No payments logged yet.
                </div>
              `
          }
        </div>
      </div>
    `;
  }


  return `
    <div class="payment-schedule">
      <h3>
        Payment schedule
      </h3>


      <div class="payment-schedule-summary">
        <div class="payment-summary-item">
          <div class="payment-summary-label">
            Scheduled total
          </div>
          <div
            class="payment-summary-value"
            data-scheduled-total
          >
            ${formatMoney(scheduled)}
          </div>
        </div>


        <div class="payment-summary-item">
          <div class="payment-summary-label">
            Still unscheduled
          </div>
          <div
            class="payment-summary-value"
            data-unscheduled-total
          >
            ${formatMoney(unscheduled)}
          </div>
        </div>
      </div>


      <div
        class="payment-schedule-warning"
        data-schedule-warning
      >
        ${
          unscheduled > 0
            ? `${formatMoney(unscheduled)} still needs to be scheduled.`
            : "Payment schedule matches the reservation total."
        }
      </div>


      <div class="payment-schedule-list">
        ${
          schedule.length
            ? schedule
                .map(
                  item => `
                    <div
                      class="payment-schedule-row"
                      data-payment-schedule-id="${item.id}"
                    >
                      <label>
                        Payment label
                        <input
                          type="text"
                          value="${item.label || "Payment"}"
                          data-payment-label
                        >
                      </label>


                      <label>
                        Amount due
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value="${Number(item.amount_due || 0)}"
                          data-payment-due-amount
                        >
                      </label>


                      <label>
                        Due date
                        <input
                          type="date"
                          value="${item.due_date}"
                          data-payment-due-date
                        >
                      </label>


                      <div class="payment-schedule-actions">
                        <span
                          class="payment-installment-status ${item.status}"
                        >
                          ${
                            item.status === "paid"
                              ? "Paid"
                              : item.status === "partial"
                                ? `${formatMoney(item.remaining)} left`
                                : item.status === "due"
                                  ? "Due"
                                  : "Upcoming"
                          }
                        </span>


                        <div
                          class="row"
                        >
                          <button
                            type="button"
                            data-payment-schedule-action="save"
                          >
                            Save
                          </button>


                          <button
                            type="button"
                            class="danger"
                            data-payment-schedule-action="delete"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  `
                )
                .join("")
            : `
              <div class="meta">
                No payment installments scheduled yet.
              </div>
            `
        }
      </div>


      <div class="payment-add-schedule">
        <div class="row">
          <label>
            Label
            <input
              type="text"
              placeholder="Deposit, final balance…"
              data-new-payment-label
            >
          </label>


          <label>
            Amount
            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Amount"
              data-new-payment-amount
            >
          </label>


          <label>
            Due date
            <input
              type="date"
              data-new-payment-date
            >
          </label>


          <button
            type="button"
            class="use-remaining-btn"
            data-use-remaining
            ${unscheduled <= 0 ? "disabled" : ""}
          >
            Use remaining balance
          </button>


          <button
            type="button"
            data-action="add-payment-schedule"
          >
            Add due date
          </button>
        </div>
      </div>
    </div>


    <div
      class="payment-history"
      style="margin-top:14px;"
    >
      <h3>
        Payment history
      </h3>


      <div class="payment-history-list">
        ${
          history.length
            ? history
                .map(
                  payment =>
                    paymentHistoryRowMarkup(payment, reservation)
                )
                .join("")
            : `
              <div class="meta">
                No payments logged yet.
              </div>
            `
        }
      </div>
    </div>
  `;
}




function reservationDocumentsMarkup(reservation) {
  const documents = documentsForReservation(reservation.id);

  return `
    <details class="reservation-documents">
      <summary style="cursor:pointer;font-weight:700;color:#0d2b4d;">
        Documents (${documents.length})
      </summary>

      <div class="reservation-document-list">
        ${
          documents.length
            ? documents.map(document => `
                <div
                  class="reservation-document-row"
                  data-reservation-document-id="${document.id}"
                >
                  <div class="reservation-document-title">
                    ${escapeDocumentText(document.label)}
                  </div>
                  <div class="meta">
                    ${escapeDocumentText(document.original_name)}
                    · Uploaded ${new Date(document.uploaded_at).toLocaleString()}
                  </div>
                  ${
                    document.description
                      ? `<div class="reservation-document-description">${escapeDocumentText(document.description)}</div>`
                      : ""
                  }
                  <div class="reservation-document-actions">
                    <button
                      type="button"
                      data-reservation-document-action="open"
                    >
                      Open / download
                    </button>
                    <button
                      type="button"
                      class="danger"
                      data-reservation-document-action="delete"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              `).join("")
            : `<div class="meta">No documents uploaded yet.</div>`
        }
      </div>

      <div class="reservation-document-form">
        <label>
          Document label
          <input
            type="text"
            maxlength="100"
            placeholder="Lease, ID, payment receipt..."
            data-reservation-document-label
          >
        </label>
        <label>
          Short description
          <textarea
            rows="2"
            maxlength="500"
            placeholder="Optional note about this document"
            data-reservation-document-description
          ></textarea>
        </label>
        <label>
          Choose file
          <input
            type="file"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.txt,.rtf"
            data-reservation-document-file
          >
        </label>
        <button
          type="button"
          data-reservation-document-action="upload"
        >
          Upload document
        </button>
      </div>
    </details>
  `;
}



function reservationCard(r) {
  const lease =
    leaseForReservation(
      r.id
    );

  const status =
    r.status ||
    "pending";


  const totals =
    paymentTotals(
      r
    );


  let paymentStatus =
    r.payment_status ||
    "waiting";


  if (
    totals.totalDue > 0
  ) {
    if (
      totals.balance <= 0
    ) {
      paymentStatus =
        "paid";
    } else if (
      totals.paid > 0
    ) {
      paymentStatus =
        "partial";
    } else {
      paymentStatus =
        "waiting";
    }
  }


  const showAccept =
    status ===
      "pending" ||
    status ===
      "requested";


  const showDecline =
    status ===
      "pending" ||
    status ===
      "requested";


  const showCancel =
    status ===
      "pending_payment" ||
    status ===
      "booked";


  const canTakePayment =
    status !==
      "declined" &&
    status !==
      "cancelled" &&
    status !==
      "waitlisted" &&
    totals.balance > 0;


  const ownerSignatureReady =
    Boolean(
      lease &&
      totals.paid > 0 &&
      (
        lease.status ===
          "awaiting_payment" ||
        lease.status ===
          "awaiting_owner_signature"
      )
    );


  const displayLeaseStatus =
    ownerSignatureReady
      ? "owner_signature_required"
      : lease?.status || "";


  return `
    <article
      class="card res"
      data-id="${r.id}"
    >
      <div>
        <h2>
          ${r.guest_name || "Guest"}
        </h2>


        <div class="meta">
          <strong>
            ${r.property_name}
          </strong>


          <br>


          ${formatDate(r.arrival_date)}
          –
          ${formatDate(r.departure_date)}


          <br>


          ${r.guest_email || ""}


          ${
            r.guest_phone
              ? ` · ${r.guest_phone}`
              : ""
          }


          <br>


          ${r.adults || 0}
          guest(s)


          ${
            r.dogs
              ? ` · ${r.dogs} dog(s)`
              : ""
          }


          ${
            r.booking_source
              ? `<br>Source: ${r.booking_source.replaceAll("_", " ")}`
              : ""
          }


          ${
            r.brokerage_name
              ? `<br>Brokerage: ${r.brokerage_name}`
              : ""
          }


          ${
            r.agent_name
              ? `<br>Agent: ${r.agent_name}`
              : ""
          }


          ${
            r.agent_phone
              ? ` · ${r.agent_phone}`
              : ""
          }


          ${
            r.agent_email
              ? `<br>${r.agent_email}`
              : ""
          }


          ${
            r.owner_notes
              ? `<br>Notes: ${r.owner_notes}`
              : ""
          }
        </div>


        <span class="badge">
          ${status.replaceAll("_", " ")}
        </span>


        <span class="badge">
          payment:
          ${paymentStatus.replaceAll("_", " ")}
        </span>

        ${
          lease
            ? `
              <span class="badge">
                lease:
                ${displayLeaseStatus.replaceAll("_", " ")}
              </span>
            `
            : ""
        }


        ${
          r.hold_expires_at &&
          (
            status ===
              "pending_payment" ||
            status ===
              "expired"
          )
            ? `
              <div class="meta hold">
                ${
                  status === "expired"
                    ? "Hold expired and dates released:"
                    : "Hold expires:"
                }
                ${new Date(r.hold_expires_at).toLocaleString()}
              </div>
            `
            : ""
        }

        ${
          !lease
            ? `
              <details
                style="margin-top:14px;"
                open
              >
                <summary
                  style="cursor:pointer;font-weight:700;color:#0d2b4d;"
                >
                  Lease settings
                </summary>

                <div
                  class="form-grid"
                  style="margin-top:12px;"
                >
                  <label>
                    Rental type
                    <select data-lease-rental-type>
                      <option
                        value="standard"
                        ${
                          (r.rental_type || "standard") === "standard"
                            ? "selected"
                            : ""
                        }
                      >
                        Regular summer
                      </option>

                      <option
                        value="senior_week"
                        ${
                          r.rental_type === "senior_week"
                            ? "selected"
                            : ""
                        }
                      >
                        Senior Week
                      </option>

                      <option
                        value="winter"
                        ${
                          r.rental_type === "winter"
                            ? "selected"
                            : ""
                        }
                      >
                        Winter rental
                      </option>
                    </select>
                  </label>

                  <label>
                    Security deposit
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value="${r.security_deposit ?? 0}"
                      data-lease-security-deposit
                    >
                  </label>

                  <label class="full">
                    Linens override
                    <textarea
                      rows="2"
                      placeholder="Leave blank to use property default"
                      data-lease-linens
                    >${r.lease_overrides?.linens_text ?? ""}</textarea>
                  </label>

                  <label class="full">
                    Bed configuration override
                    <input
                      type="text"
                      placeholder="Leave blank to use property default"
                      value="${r.lease_overrides?.bed_configuration ?? ""}"
                      data-lease-beds
                    >
                  </label>

                  <label>
                    Beach tags override
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Property default"
                      value="${r.lease_overrides?.beach_tags ?? ""}"
                      data-lease-beach-tags
                    >
                  </label>

                  <label>
                    Beach chairs override
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Property default"
                      value="${r.lease_overrides?.beach_chairs ?? ""}"
                      data-lease-beach-chairs
                    >
                  </label>

                  ${[
                    ["washer_dryer", "Washer / dryer"],
                    ["internet", "Internet"],
                    ["smart_tv", "Smart TV"],
                    ["coffee_pot", "Coffee pot"],
                    ["fully_stocked_kitchen", "Fully stocked kitchen"]
                  ].map(([key,label]) => `
                    <label>
                      ${label}
                      <select data-lease-boolean="${key}">
                        <option value="">Property default</option>
                        <option
                          value="true"
                          ${r.lease_overrides?.[key] === true ? "selected" : ""}
                        >
                          Yes
                        </option>
                        <option
                          value="false"
                          ${r.lease_overrides?.[key] === false ? "selected" : ""}
                        >
                          No
                        </option>
                      </select>
                    </label>
                  `).join("")}
                </div>

                <div
                  class="row"
                  style="margin-top:10px;"
                >
                  <button
                    type="button"
                    data-action="save_lease_settings"
                  >
                    Save lease settings
                  </button>
                </div>
              </details>
            `
            : ""
        }


        <div class="payment-summary">
          <div class="payment-summary-grid">
            <div class="payment-summary-item">
              <div class="payment-summary-label">
                Total due
              </div>
              <div class="payment-summary-value">
                ${formatMoney(totals.totalDue)}
              </div>
            </div>


            <div class="payment-summary-item">
              <div class="payment-summary-label">
                Paid so far
              </div>
              <div class="payment-summary-value">
                ${formatMoney(totals.paid)}
              </div>
            </div>


            <div class="payment-summary-item">
              <div class="payment-summary-label">
                Balance
              </div>
              <div class="payment-summary-value">
                ${formatMoney(totals.balance)}
              </div>
            </div>
          </div>


          ${
            canTakePayment
              ? `
                <div class="payment-log-row">
                  <label>
                    Payment amount
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      max="${totals.balance}"
                      placeholder="Amount"
                      data-amount
                    >
                  </label>


                  <label>
                    Method
                    <select data-method>
                      <option value="zelle">Zelle</option>
                      <option value="venmo">Venmo</option>
                      <option value="credit_card">Credit card</option>
                      <option value="check">Check</option>
                    </select>
                  </label>


                  <label>
                    Payment received date
                    <input
                      type="date"
                      value="${isoDate(new Date())}"
                      data-received-date
                    >
                  </label>


                  <button
                    type="button"
                    data-action="paid"
                  >
                    Log payment
                  </button>
                </div>
              `
              : totals.totalDue > 0
                ? `
                  <div class="notice">
                    Paid in full
                  </div>
                `
                : ""
          }


          ${paymentScheduleMarkup(r)}
        </div>


        ${reservationDocumentsMarkup(r)}
      </div>


      <div class="actions">
        ${
          showAccept
            ? `
              <button
                class="primary"
                data-action="accept"
              >
                Accept · 24h hold
              </button>
            `
            : ""
        }


        ${
          showDecline
            ? `
              <button
                data-action="decline"
              >
                Decline
              </button>
            `
            : ""
        }


        ${
          !lease &&
          (
            status === "pending_payment" ||
            status === "booked"
          )
            ? `
              <button
                class="primary"
                data-action="create_lease"
              >
                Create lease
              </button>
            `
            : ""
        }

        ${
          ownerSignatureReady
            ? `
              <button
                class="primary"
                data-action="owner_sign"
              >
                Review & sign lease
              </button>
            `
            : ""
        }


        ${
          showCancel
            ? `
              <button
                class="danger"
                data-action="cancel"
              >
                Cancel reservation
              </button>
            `
            : ""
        }
      </div>
    </article>
  `;
}




function activeReservation(
  reservation
) {
  return ![
    "cancelled",
    "declined",
    "expired"
  ].includes(
    reservation.status
  );
}




function pendingReservation(
  reservation
) {
  return [
    "pending",
    "requested"
  ].includes(
    reservation.status
  );
}




function reservationNights(
  reservation
) {
  if (
    !reservation.arrival_date ||
    !reservation.departure_date
  ) {
    return 0;
  }


  return Math.max(
    0,
    Math.round(
      (
        parseDate(
          reservation.departure_date
        ) -
        parseDate(
          reservation.arrival_date
        )
      ) /
      (
        24 *
        60 *
        60 *
        1000
      )
    )
  );
}




function renderDashboardStats() {
  const booked =
    currentReservations.filter(
      reservation =>
        activeReservation(
          reservation
        ) &&
        reservation.status ===
          "booked"
    );


  const nightsBooked =
    booked.reduce(
      (
        total,
        reservation
      ) =>
        total +
        reservationNights(
          reservation
        ),
      0
    );


  const pendingCount =
    currentReservations.filter(
      pendingReservation
    ).length;


  const cleaningCount =
    currentCleanings.filter(
      cleaning =>
        cleaning.status ===
          "waiting" ||
        cleaning.status ===
          "confirmed"
    ).length;


  const rentalIncome =
    currentReservations
      .filter(
        reservation =>
          reservation.payment_status ===
            "paid" &&
          activeReservation(
            reservation
          )
      )
      .reduce(
        (
          total,
          reservation
        ) =>
          total +
          Number(
            reservation.amount_received ||
            reservation.amount_due ||
            0
          ),
        0
      );


  dashboardStats.innerHTML = `
    <article class="stat-card">
      <div class="stat-icon">▣</div>
      <div>
        <div class="stat-number">
          ${nightsBooked}
        </div>
        <div class="stat-label">
          Nights booked
        </div>
        <div class="stat-sub">
          Active booked stays
        </div>
      </div>
    </article>


    <article class="stat-card">
      <div class="stat-icon">✓</div>
      <div>
        <div class="stat-number">
          ${pendingCount}
        </div>
        <div class="stat-label">
          Pending requests
        </div>
        <div class="stat-sub">
          Needs review
        </div>
      </div>
    </article>


    <article class="stat-card">
      <div class="stat-icon">♨</div>
      <div>
        <div class="stat-number">
          ${cleaningCount}
        </div>
        <div class="stat-label">
          Cleanings
        </div>
        <div class="stat-sub">
          Waiting or confirmed
        </div>
      </div>
    </article>


    <article class="stat-card">
      <div class="stat-icon">$</div>
      <div>
        <div class="stat-number">
          ${formatMoney(
            rentalIncome
          )}
        </div>
        <div class="stat-label">
          Rental income
        </div>
        <div class="stat-sub">
          Payments logged
        </div>
      </div>
    </article>
  `;


  if (pendingCount) {
    sidebarPendingCount.hidden =
      false;


    sidebarPendingCount.textContent =
      pendingCount;
  } else {
    sidebarPendingCount.hidden =
      true;


    sidebarPendingCount.textContent =
      "";
  }
}




function renderDashboardCalendar() {
  const year =
    calendarDate.getFullYear();


  const month =
    calendarDate.getMonth();


  const monthTitle =
    calendarDate.toLocaleDateString(
      "en-US",
      {
        month: "long",
        year: "numeric"
      }
    );


  const firstDay =
    new Date(
      year,
      month,
      1
    );


  const daysInMonth =
    new Date(
      year,
      month + 1,
      0
    ).getDate();


  const properties =
    currentProperties.map(
      property => {
        let cells = "";


        for (
          let blank = 0;
          blank <
            firstDay.getDay();
          blank++
        ) {
          cells += `
            <div
              class="dashboard-mini-day blank"
            ></div>
          `;
        }


        for (
          let day = 1;
          day <= daysInMonth;
          day++
        ) {
          const dateString =
            isoDate(
              new Date(
                year,
                month,
                day
              )
            );


          const items =
            calendarItemsForDay(
              property.id,
              dateString
            );


          const paymentItems =
            paymentDueItemsForDay(
              property.id,
              dateString
            );


          cells += `
            <div
              class="dashboard-mini-day"
            >
              <div
                class="dashboard-mini-date"
              >
                ${day}
              </div>


              ${
                [
                  ...items.map(
                    item => ({
                      label:
                        item.reservation.guest_name ||
                        "Guest",
                      status:
                        item.status
                    })
                  ),
                  ...paymentItems.map(
                    item => ({
                      label:
                        `💵 ${item.reservation.guest_name || "Guest"}`,
                      status:
                        "pending_payment"
                    })
                  )
                ]
                  .slice(0, 2)
                  .map(
                    item => `
                      <span
                        class="dashboard-mini-item ${item.status}"
                      >
                        ${item.label}
                      </span>
                    `
                  )
                  .join("")
              }
            </div>
          `;
        }


        return `
          <div
            class="dashboard-calendar-property"
          >
            <h3>
              ${property.name}
            </h3>


            <div
              class="dashboard-mini-grid"
            >
              ${cells}
            </div>
          </div>
        `;
      }
    )
    .join("");


  dashboardCalendar.innerHTML = `
    <div
      class="dashboard-calendar-preview-title"
    >
      ${monthTitle}
    </div>


    <div
      class="dashboard-calendar-properties"
    >
      ${properties}
    </div>
  `;
}




function pendingMiniCard(
  reservation
) {
  return `
    <article
      class="pending-mini"
    >
      <div
        class="pending-mini-top"
      >
        <div>
          <h3>
            ${reservation.property_name}
          </h3>
          <div class="meta">
            ${reservation.guest_name || "Guest"}
          </div>
        </div>


        <div class="amount">
          ${
            reservation.amount_due
              ? formatMoney(
                  reservation.amount_due
                )
              : ""
          }
        </div>
      </div>


      <div class="meta">
        ${formatDate(reservation.arrival_date)}
        –
        ${formatDate(reservation.departure_date)}


        <br>


        ${reservation.adults || 0}
        guest(s)


        ${
          reservation.dogs
            ? ` · ${reservation.dogs} dog(s)`
            : ""
        }
      </div>


      <div
        class="pending-mini-actions"
      >
        <button
          type="button"
          class="review"
          data-dashboard-review="${reservation.id}"
        >
          Review
        </button>
      </div>
    </article>
  `;
}




function renderDashboardPending() {
  const pending =
    currentReservations
      .filter(
        pendingReservation
      )
      .slice(0, 3);


  dashboardPendingList.innerHTML =
    pending.length
      ? pending
          .map(
            pendingMiniCard
          )
          .join("")
      : `
        <div class="empty-state">
          No pending requests right now.
        </div>
      `;


  const allPending =
    currentReservations.filter(
      pendingReservation
    );


  pendingReservationList.innerHTML =
    allPending.length
      ? allPending
          .map(
            reservationCard
          )
          .join("")
      : `
        <div class="empty-state">
          No pending reservation requests.
        </div>
      `;
}




function upcomingEvents() {
  const today =
    new Date();


  today.setHours(
    0,
    0,
    0,
    0
  );


  const events = [];


  currentReservations
    .filter(
      reservation =>
        activeReservation(
          reservation
        ) &&
        [
          "booked",
          "pending_payment"
        ].includes(
          reservation.status
        )
    )
    .forEach(
      reservation => {
        if (
          reservation.status ===
            "booked" &&
          reservation.arrival_date
        ) {
          const date =
            parseDate(
              reservation.arrival_date
            );


          if (date >= today) {
            events.push({
              type:
                "checkin",
              date:
                reservation.arrival_date,
              property:
                reservation.property_name,
              guest:
                reservation.guest_name ||
                "Guest",
              time:
                "2:00 PM"
            });
          }
        }


        if (
          reservation.status ===
            "booked" &&
          reservation.departure_date
        ) {
          const date =
            parseDate(
              reservation.departure_date
            );


          if (date >= today) {
            events.push({
              type:
                "checkout",
              date:
                reservation.departure_date,
              property:
                reservation.property_name,
              guest:
                reservation.guest_name ||
                "Guest",
              time:
                "10:00 AM"
            });
          }
        }


        scheduleAllocations(
          reservation
        )
          .filter(
            item =>
              item.remaining > 0 &&
              parseDate(
                item.due_date
              ) >= today
          )
          .forEach(
            item => {
              events.push({
                type:
                  "payment",
                date:
                  item.due_date,
                property:
                  reservation.property_name,
                guest:
                  reservation.guest_name ||
                  "Guest",
                time:
                  item.label ||
                  "Payment due",
                amount:
                  item.remaining
              });
            }
          );
      }
    );


  return events
    .sort(
      (a, b) => {
        const dateDiff =
          parseDate(a.date) -
          parseDate(b.date);


        if (dateDiff !== 0) {
          return dateDiff;
        }


        const order = {
          checkout: 1,
          payment: 2,
          checkin: 3
        };


        return (
          order[a.type] -
          order[b.type]
        );
      }
    )
    .slice(0, 4);
}




function renderDashboardUpcoming() {
  const events =
    upcomingEvents();


  dashboardUpcoming.innerHTML =
    events.length
      ? events
          .map(
            event => {
              const date =
                parseDate(
                  event.date
                );


              const month =
                date.toLocaleDateString(
                  "en-US",
                  {
                    month:
                      "short"
                  }
                );


              const day =
                date.getDate();


              return `
                <article
                  class="upcoming-event"
                >
                  <span
                    class="event-type ${event.type}"
                  >
                    ${
                      event.type ===
                        "checkin"
                        ? "CHECK-IN"
                        : event.type ===
                            "checkout"
                          ? "CHECK-OUT"
                          : "PAYMENT DUE"
                    }
                  </span>


                  <div
                    class="event-date"
                  >
                    ${month} ${day}
                  </div>


                  <div
                    class="event-property"
                  >
                    ${event.property}
                  </div>


                  <div
                    class="event-meta"
                  >
                    ${event.guest}
                    <br>
                    ${
                      event.type ===
                        "payment"
                        ? `${event.time} · ${formatMoney(event.amount)}`
                        : event.time
                    }
                  </div>
                </article>
              `;
            }
          )
          .join("")
      : `
        <div class="empty-state">
          No upcoming events.
        </div>
      `;
}




function renderDashboard() {
  renderDashboardStats();
  renderDashboardCalendar();
  renderDashboardPending();
  renderDashboardUpcoming();
}




function showOwnerView(
  view
) {
  const titles = {
    dashboard: [
      "Welcome back, Janis!",
      "Here’s what’s happening at your shore homes."
    ],
    calendar: [
      "Calendar",
      "See reservations across both properties."
    ],
    pending: [
      "Pending requests",
      "Review new booking requests and start payment holds."
    ],
    reservations: [
      "Reservations",
      "View every reservation in one place."
    ],
    "add-reservation": [
      "Add reservation",
      "Enter an existing or manual booking."
    ],
    pricing: [
      "Pricing & fees",
      "Control rates, stay rules, cleaning fees, and pet fees."
    ],
    photos: [
      "Photos",
      "Upload, reorder, and choose the main photo for each property."
    ],
    cleaning: [
      "Cleaning dashboard",
      "Manage upcoming turnovers and cleaner confirmations."
    ]
  };


  document
    .querySelectorAll(
      "[data-owner-panel]"
    )
    .forEach(
      panel => {
        panel.classList.toggle(
          "active",
          panel.dataset.ownerPanel ===
            view
        );
      }
    );


  document
    .querySelectorAll(
      ".owner-nav-link[data-owner-view]"
    )
    .forEach(
      button => {
        button.classList.toggle(
          "active",
          button.dataset.ownerView ===
            view
        );
      }
    );


  // Full-size property photos are expensive to download. Only build the
  // photo manager when the owner intentionally opens the Photos view.
  if (view === "photos") {
    renderPhotoManager();
  }


  const [
    title,
    subtitle
  ] =
    titles[view] ||
    titles.dashboard;


  ownerPageTitle.textContent =
    title;


  ownerPageSubtitle.textContent =
    subtitle;


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}




async function refresh() {
  try {
    portalMessage.className = "";
    portalMessage.textContent = "";


    try {
      const expirationResponse =
        await fetch(
          "/api/expire-holds",
          {
            method: "POST"
          }
        );

      if (!expirationResponse.ok) {
        console.warn(
          "Expired holds could not be released automatically."
        );
      }
    } catch (expirationError) {
      console.warn(
        "Expired hold cleanup failed:",
        expirationError
      );
    }


    await loadReservations();
    await loadCleanings();
    await loadRatePeriods();
    await loadPropertyPhotos();
    await loadLeases();
    await loadPayments();
    await loadPaymentSchedule();
    await loadReservationDocuments();


    reservationList.innerHTML =
      currentReservations.length
        ? currentReservations
            .map(
              reservationCard
            )
            .join("")
        : `
          <div class="card">
            No reservation requests yet.
          </div>
        `;


    renderOwnerCalendar();
    renderCleaningDashboard();
    renderPropertySettings();
    renderRatePeriods();
    renderDashboard();


  } catch (err) {
    message(
      portalMessage,
      err.message,
      true
    );
  }
}




function toggleBrokerageFields() {
  if (
    bookingSource.value ===
    "brokerage"
  ) {
    brokerageFields
      .classList
      .add("show");
  } else {
    brokerageFields
      .classList
      .remove("show");
  }
}




function showPortal() {
  loginView.hidden =
    true;

  portalView.hidden =
    false;

  loadProperties()
    .then(
      async () => {
        await refresh();

        const params =
          new URLSearchParams(
            window.location.search
          );

        const requestedSection =
          params.get("section");

        const reservationId =
          params.get("reservation");

        if (
          requestedSection ===
          "pending"
        ) {
          showOwnerView(
            "pending"
          );

          if (reservationId) {
            window.setTimeout(
              () => {
                const card =
                  pendingReservationList
                    .querySelector(
                      `[data-id="${reservationId}"]`
                    );

                if (card) {
                  card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                  });
                }
              },
              100
            );
          }

          return;
        }

        showOwnerView(
          "dashboard"
        );
      }
    );
}




function signOut() {
  token = "";


  sessionStorage.removeItem(
    "dts_token"
  );


  portalView.hidden =
    true;


  loginView.hidden =
    false;
}




loginForm.addEventListener(
  "submit",
  async event => {


    event.preventDefault();


    const form =
      new FormData(
        loginForm
      );


    try {
      await login(
        form.get("email"),
        form.get("password")
      );


      showPortal();


    } catch (err) {
      message(
        loginMessage,
        err.message,
        true
      );
    }
  }
);




logoutButton.addEventListener(
  "click",
  signOut
);




bookingSource.addEventListener(
  "change",
  toggleBrokerageFields
);




calendarPrev.addEventListener(
  "click",
  () => {
    const monthsBack =
      calendarViewMode === "year"
        ? 12
        : 1;

    calendarDate =
      new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() - monthsBack,
        1
      );


    renderOwnerCalendar();
  }
);




calendarNext.addEventListener(
  "click",
  () => {
    const monthsForward =
      calendarViewMode === "year"
        ? 12
        : 1;

    calendarDate =
      new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() + monthsForward,
        1
      );


    renderOwnerCalendar();
  }
);




calendarToday.addEventListener(
  "click",
  () => {
    const today =
      new Date();


    calendarDate =
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      );

    calendarViewMode = "month";


    renderOwnerCalendar();
  }
);



calendarJump.addEventListener(
  "change",
  () => {
    if (!calendarJump.value) {
      return;
    }

    const [year, month] =
      calendarJump.value
        .split("-")
        .map(Number);

    calendarDate =
      new Date(year, month - 1, 1);
    calendarViewMode = "month";
    renderOwnerCalendar();
  }
);



calendarYearView.addEventListener(
  "click",
  () => {
    calendarViewMode =
      calendarViewMode === "year"
        ? "month"
        : "year";
    renderOwnerCalendar();
  }
);




manualReservationForm.addEventListener(
  "submit",
  async event => {


    event.preventDefault();


    manualReservationMessage.className =
      "";


    manualReservationMessage.textContent =
      "";


    const form =
      new FormData(
        manualReservationForm
      );




    const source =
      form.get(
        "booking_source"
      );




    const amountDue =
      form.get(
        "amount_due"
      );




    const paymentStatus =
      form.get(
        "payment_status"
      );




    const reservation = {


      property_id:
        form.get(
          "property_id"
        ),


      booking_source:
        source,


      guest_name:
        form.get(
          "guest_name"
        ),


      guest_email:
        form.get(
          "guest_email"
        ) || null,


      guest_phone:
        form.get(
          "guest_phone"
        ) || null,


      adults:
        Number(
          form.get(
            "adults"
          ) || 1
        ),


      arrival_date:
        form.get(
          "arrival_date"
        ),


      departure_date:
        form.get(
          "departure_date"
        ),


      amount_due:
        amountDue
          ? Number(
              amountDue
            )
          : null,


      payment_status:
        paymentStatus,


      status:
        "booked",


      brokerage_name:
        source ===
          "brokerage"
          ? form.get(
              "brokerage_name"
            ) || null
          : null,


      agent_name:
        source ===
          "brokerage"
          ? form.get(
              "agent_name"
            ) || null
          : null,


      agent_phone:
        source ===
          "brokerage"
          ? form.get(
              "agent_phone"
            ) || null
          : null,


      agent_email:
        source ===
          "brokerage"
          ? form.get(
              "agent_email"
            ) || null
          : null,


      owner_notes:
        form.get(
          "owner_notes"
        ) || null
    };




    try {


      await createReservation(
        reservation
      );




      message(
        manualReservationMessage,
        "Reservation saved."
      );




      manualReservationForm
        .reset();




      toggleBrokerageFields();




      await refresh();




    } catch (err) {


      message(
        manualReservationMessage,
        err.message,
        true
      );


    }
  }
);




reservationList.addEventListener(
  "click",
  async event => {


    const button =
      event.target.closest(
        "button[data-action]"
      );




    if (!button) {
      return;
    }




    const card =
      button.closest(
        "[data-id]"
      );




    const id =
      card.dataset.id;




    const action =
      button.dataset.action;




    try {


      button.disabled =
        true;




      if (
        action ===
        "accept"
      ) {


        const holdExpiresAt =
          new Date(
            Date.now() +
            24 * 60 * 60 * 1000
          ).toISOString();


        await updateReservation(
          id,
          {
            status:
              "pending_payment",


            hold_expires_at:
              holdExpiresAt
          }
        );


        const reservation =
          currentReservations.find(
            item =>
              String(item.id) ===
              String(id)
          );

        if (reservation) {
          await sendReservationApprovalEmail({
            ...reservation,
            status: "pending_payment",
            hold_expires_at:
              holdExpiresAt
          });
        }


        message(
          portalMessage,
          "Accepted. The 24-hour payment hold has started."
        );


      }




      if (
        action ===
        "decline"
      ) {


        await updateReservation(
          id,
          {
            status:
              "declined",


            hold_expires_at:
              null
          }
        );




        message(
          portalMessage,
          "Reservation request declined."
        );


      }




      if (
        action ===
        "cancel"
      ) {


        const confirmed =
          window.confirm(
            "Cancel this reservation and reopen the dates?"
          );




        if (!confirmed) {
          button.disabled =
            false;


          return;
        }




        await updateReservation(
          id,
          {
            status:
              "cancelled",


            hold_expires_at:
              null
          }
        );




        message(
          portalMessage,
          "Reservation cancelled. The dates are available again."
        );


      }




      if (
        action ===
        "save_lease_settings"
      ) {
        const reservation =
          currentReservations.find(
            item =>
              item.id === id
          );

        if (!reservation) {
          throw new Error(
            "Reservation could not be found."
          );
        }

        const rentalType =
          card.querySelector(
            "[data-lease-rental-type]"
          ).value;

        const securityDeposit =
          Number(
            card.querySelector(
              "[data-lease-security-deposit]"
            ).value || 0
          );

        const overrides = {};

        const linens =
          card.querySelector(
            "[data-lease-linens]"
          ).value.trim();

        const beds =
          card.querySelector(
            "[data-lease-beds]"
          ).value.trim();

        const beachTags =
          card.querySelector(
            "[data-lease-beach-tags]"
          ).value;

        const beachChairs =
          card.querySelector(
            "[data-lease-beach-chairs]"
          ).value;

        if (linens) {
          overrides.linens_text =
            linens;
        }

        if (beds) {
          overrides.bed_configuration =
            beds;
        }

        if (beachTags !== "") {
          overrides.beach_tags =
            Number(beachTags);
        }

        if (beachChairs !== "") {
          overrides.beach_chairs =
            Number(beachChairs);
        }

        card
          .querySelectorAll(
            "[data-lease-boolean]"
          )
          .forEach(select => {
            if (select.value === "") {
              return;
            }

            overrides[
              select.dataset.leaseBoolean
            ] =
              select.value === "true";
          });

        await updateReservation(
          id,
          {
            rental_type:
              rentalType,

            security_deposit:
              securityDeposit,

            lease_overrides:
              overrides
          }
        );

        message(
          portalMessage,
          "Lease settings saved."
        );
      }


      if (
        action ===
        "create_lease"
      ) {
        const reservation =
          currentReservations.find(
            item =>
              item.id === id
          );

        if (!reservation) {
          throw new Error(
            "Reservation could not be found."
          );
        }

        const originalText =
          button.textContent;

        button.textContent =
          "Creating lease…";

        message(
          portalMessage,
          "Creating lease and sending the guest signing email…"
        );

        try {
          const leaseResult =
            await createLeaseForReservation(
              reservation
            );

          message(
            portalMessage,
            "Lease created and signing email sent to the guest."
          );

          window.alert(
            leaseResult.email_sent
              ? "Lease created. The signing email was sent to the guest."
              : "Lease created, but the email was not confirmed as sent."
          );
        } catch (leaseError) {
          window.alert(
            `Lease error: ${leaseError.message}`
          );

          throw leaseError;
        } finally {
          button.textContent =
            originalText;
        }
      }


      if (
        action ===
        "owner_sign"
      ) {
        const reservation =
          currentReservations.find(
            item =>
              item.id === id
          );

        const lease =
          leaseForReservation(id);

        if (
          !reservation ||
          !lease
        ) {
          throw new Error(
            "Reservation or lease could not be found."
          );
        }

        const originalText =
          button.textContent;

        button.textContent =
          "Opening lease…";

        try {
          const result =
            await prepareOwnerLeaseSignature(
              reservation,
              lease
            );

          if (!result.signing_url) {
            throw new Error(
              "Owner signing link was not returned."
            );
          }

          window.location.href =
            result.signing_url;
        } finally {
          button.textContent =
            originalText;
        }
      }


      if (
        action ===
        "paid"
      ) {


        const amount =
          card
            .querySelector(
              "[data-amount]"
            )
            .value;




        const method =
          card
            .querySelector(
              "[data-method]"
            )
            .value;




        if (
          !amount ||
          Number(amount) <= 0
        ) {


          throw new Error(
            "Enter the payment amount first."
          );


        }




    await addPayment(
  id,
  amount,
  method,
  card.querySelector(
    "[data-received-date]"
  )?.value
);

const reservation =
  currentReservations.find(
    item =>
      item.id === id
  );

if (!reservation) {
  throw new Error(
    "Reservation could not be found."
  );
}

const existingLease =
  leaseForReservation(id);

let leaseCreated =
  false;

if (!existingLease) {
  await createLeaseForReservation(
    reservation
  );

  leaseCreated =
    true;
}

message(
  portalMessage,
  leaseCreated
    ? `Payment recorded as ${method.replaceAll("_", " ")}. Lease created and signing email sent to the guest.`
    : `Payment recorded as ${method.replaceAll("_", " ")}.`
);




      await refresh();




      }  
      } catch (err) {


      message(
        portalMessage,
        err.message,
        true
      );




    } finally {


      button.disabled =
        false;


    }
  }
);




pendingReservationList.addEventListener(
  "click",
  async event => {


    const button =
      event.target.closest(
        "button[data-action]"
      );




    if (!button) {
      return;
    }




    const card =
      button.closest(
        "[data-id]"
      );




    const id =
      card.dataset.id;




    const action =
      button.dataset.action;




    try {


      button.disabled =
        true;




      if (
        action ===
        "accept"
      ) {


        const holdExpiresAt =
          new Date(
            Date.now() +
            24 * 60 * 60 * 1000
          ).toISOString();


        await updateReservation(
          id,
          {
            status:
              "pending_payment",


            hold_expires_at:
              holdExpiresAt
          }
        );


        const guestReservation =
          currentReservations.find(
            item =>
              String(item.id) ===
              String(id)
          );

        if (guestReservation) {
          await sendReservationApprovalEmail({
            ...guestReservation,
            status: "pending_payment",
            hold_expires_at:
              holdExpiresAt
          });
        }


        message(
          portalMessage,
          "Accepted. The 24-hour payment hold has started."
        );
try {
  const reservation =
    currentReservations.find(
      item =>
        String(item.id) ===
        String(id)
    );

  if (
    reservation &&
    reservation.agent_email
  ) {
    const property =
      currentProperties.find(
        item =>
          String(item.id) ===
          String(reservation.property_id)
      );

    const agentResponse =
      await fetch(
        "/api/send-email",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body:
            JSON.stringify({
              to:
                reservation.agent_email,
              subject:
                `Reservation accepted — ${reservation.guest_name || "Guest"}`,
              html:
                `<p>Hi ${reservation.agent_name || "there"},</p>
                 <p>The reservation for <strong>${reservation.guest_name || "Guest"}</strong> has been accepted.</p>
                 <p><strong>${property?.name || reservation.property_name || "Down the Shore"}</strong><br>
                 ${reservation.arrival_date} through ${reservation.departure_date}</p>
                 <p>The 24-hour payment hold has started.</p>
                 <p>Thank you,<br>Down the Shore</p>`
            })
        }
      );

    if (!agentResponse.ok) {
      throw new Error(
        "Agent email could not be sent."
      );
    }
  }
} catch (agentError) {
  console.error(
    "Agent email error:",
    agentError
  );
}
        await refresh();


      }




      if (
        action ===
        "decline"
      ) {


        await updateReservation(
          id,
          {
            status:
              "declined",


            hold_expires_at:
              null
          }
        );




        message(
          portalMessage,
          "Reservation request declined."
        );


      }




      if (
        action ===
        "cancel"
      ) {


        const confirmed =
          window.confirm(
            "Cancel this reservation and reopen the dates?"
          );




        if (!confirmed) {
          button.disabled =
            false;


          return;
        }




        await updateReservation(
          id,
          {
            status:
              "cancelled",


            hold_expires_at:
              null
          }
        );




        message(
          portalMessage,
          "Reservation cancelled. The dates are available again."
        );


      }




      if (
        action ===
        "create_lease"
      ) {
        const reservation =
          currentReservations.find(
            item =>
              item.id === id
          );

        if (!reservation) {
          throw new Error(
            "Reservation could not be found."
          );
        }

        const originalText =
          button.textContent;

        button.textContent =
          "Creating lease…";

        message(
          portalMessage,
          "Creating lease and sending the guest signing email…"
        );

        try {
          const leaseResult =
            await createLeaseForReservation(
              reservation
            );

          message(
            portalMessage,
            "Lease created and signing email sent to the guest."
          );

          window.alert(
            leaseResult.email_sent
              ? "Lease created. The signing email was sent to the guest."
              : "Lease created, but the email was not confirmed as sent."
          );
        } catch (leaseError) {
          window.alert(
            `Lease error: ${leaseError.message}`
          );

          throw leaseError;
        } finally {
          button.textContent =
            originalText;
        }
      }


      if (
        action ===
        "owner_sign"
      ) {
        const reservation =
          currentReservations.find(
            item =>
              item.id === id
          );

        const lease =
          leaseForReservation(id);

        if (
          !reservation ||
          !lease
        ) {
          throw new Error(
            "Reservation or lease could not be found."
          );
        }

        const originalText =
          button.textContent;

        button.textContent =
          "Opening lease…";

        try {
          const result =
            await prepareOwnerLeaseSignature(
              reservation,
              lease
            );

          if (!result.signing_url) {
            throw new Error(
              "Owner signing link was not returned."
            );
          }

          window.location.href =
            result.signing_url;
        } finally {
          button.textContent =
            originalText;
        }
      }


      if (
  action ===
  "paid"
) {
  const amount =
    card
      .querySelector(
        "[data-amount]"
      )
      .value;

  const method =
    card
      .querySelector(
        "[data-method]"
      )
      .value;

  try {
    if (
      !amount ||
      Number(amount) <= 0
    ) {
      throw new Error(
        "Enter the payment amount first."
      );
    }

    await addPayment(
      id,
      amount,
      method,
      card.querySelector(
        "[data-received-date]"
      )?.value
    );

    const reservation =
      currentReservations.find(
        item =>
          item.id === id
      );

    if (!reservation) {
      throw new Error(
        "Reservation could not be found."
      );
    }

    const existingLease =
      leaseForReservation(id);

    let leaseCreated =
      false;

    if (!existingLease) {
      await createLeaseForReservation(
        reservation
      );

      leaseCreated =
        true;
    }

    message(
      portalMessage,
      leaseCreated
        ? `Payment recorded as ${method.replaceAll("_", " ")}. Lease created and signing email sent to the guest.`
        : `Payment recorded as ${method.replaceAll("_", " ")}.`
    );

    await refresh();

  } catch (err) {
    message(
      portalMessage,
      err.message,
      true
    );

  } finally {
    button.disabled =
      false;
  }
}
      
    } catch (err) {
      message(
        portalMessage,
        err.message,
        true
      );
    } finally {
      button.disabled = false;
    }
  }
);

cleaningList.addEventListener(
  "click",
  async event => {


    const button =
      event.target.closest(
        "button[data-cleaning-action]"
      );




    if (!button) {
      return;
    }




    const card =
      button.closest(
        "[data-cleaning-id]"
      );




    const id =
      card.dataset.cleaningId;




    const action =
      button.dataset.cleaningAction;




    try {


      button.disabled =
        true;




      if (
        action ===
        "save-cleaner"
      ) {


        const cleanerName =
          card
            .querySelector(
              "[data-cleaner-name]"
            )
            .value
            .trim();




        const cleanerEmail =
          card
            .querySelector(
              "[data-cleaner-email]"
            )
            .value
            .trim();




        await updateCleaning(
          id,
          {
            cleaner_name:
              cleanerName ||
              null,


            cleaner_email:
              cleanerEmail ||
              null
          }
        );




        message(
          cleaningMessage,
          "Cleaner information saved."
        );


      }




      if (
        action ===
        "confirm"
      ) {


        await updateCleaning(
          id,
          {
            status:
              "confirmed",


            confirmed_at:
              new Date()
                .toISOString()
          }
        );




        message(
          cleaningMessage,
          "Cleaning confirmed."
        );


      }




      if (
        action ===
        "complete"
      ) {


        await updateCleaning(
          id,
          {
            status:
              "completed",


            completed_at:
              new Date()
                .toISOString()
          }
        );




        message(
          cleaningMessage,
          "Cleaning marked completed."
        );


      }




      await refresh();




    } catch (err) {


      message(
        cleaningMessage,
        err.message,
        true
      );




    } finally {


      button.disabled =
        false;


    }
  }
);








propertySettingsList.addEventListener(
  "click",
  async event => {
    const button =
      event.target.closest(
        "button[data-property-settings-action]"
      );

    if (!button) {
      return;
    }

    const card =
      button.closest(
        "[data-property-settings-id]"
      );

    const id =
      card.dataset.propertySettingsId;

    const cleaningFee =
      card.querySelector(
        "[data-property-cleaning-fee]"
      ).value;

    const petFee =
      card.querySelector(
        "[data-property-pet-fee]"
      ).value;

    const maxDogs =
      card.querySelector(
        "[data-property-max-dogs]"
      ).value;

    const beachTags =
      card.querySelector(
        "[data-property-beach-tags]"
      ).value;

    const beachChairs =
      card.querySelector(
        "[data-property-beach-chairs]"
      ).value;

    const beachTagFee =
      card.querySelector(
        "[data-property-beach-tag-fee]"
      ).value;

    try {
      button.disabled = true;

      if (
        cleaningFee === "" ||
        Number(cleaningFee) < 0
      ) {
        throw new Error(
          "Enter a valid cleaning fee."
        );
      }

      if (
        petFee === "" ||
        Number(petFee) < 0
      ) {
        throw new Error(
          "Enter a valid pet fee."
        );
      }

      if (
        maxDogs === "" ||
        Number(maxDogs) < 0
      ) {
        throw new Error(
          "Enter a valid maximum number of dogs."
        );
      }

      if (
        beachTags === "" ||
        Number(beachTags) < 0
      ) {
        throw new Error(
          "Enter a valid number of beach tags."
        );
      }

      if (
        beachChairs === "" ||
        Number(beachChairs) < 0
      ) {
        throw new Error(
          "Enter a valid number of beach chairs."
        );
      }

      if (
        beachTagFee === "" ||
        Number(beachTagFee) < 0
      ) {
        throw new Error(
          "Enter a valid lost beach tag charge."
        );
      }

      const leaseDefaults = {
        public_address:
          card.querySelector(
            "[data-property-public-address]"
          ).value.trim(),

        public_description:
          card.querySelector(
            "[data-property-public-description]"
          ).value.trim(),

        check_in_time:
          card.querySelector(
            "[data-property-check-in]"
          ).value.trim() || "2:00 PM",

        check_out_time:
          card.querySelector(
            "[data-property-check-out]"
          ).value.trim() || "10:00 AM",

        linens_text:
          card.querySelector(
            "[data-property-linens]"
          ).value.trim(),

        bed_configuration:
          card.querySelector(
            "[data-property-bed-configuration]"
          ).value.trim(),

        beach_tags:
          Number(beachTags),

        beach_chairs:
          Number(beachChairs),

        beach_tag_replacement_fee:
          Number(beachTagFee),

        washer_dryer:
          card.querySelector(
            "[data-property-washer-dryer]"
          ).checked,

        internet:
          card.querySelector(
            "[data-property-internet]"
          ).checked,

        smart_tv:
          card.querySelector(
            "[data-property-smart-tv]"
          ).checked,

        coffee_pot:
          card.querySelector(
            "[data-property-coffee-pot]"
          ).checked,

        fully_stocked_kitchen:
          card.querySelector(
            "[data-property-stocked-kitchen]"
          ).checked
      };

      await updateProperty(
        id,
        {
          cleaning_fee:
            Number(cleaningFee),

          pet_fee:
            Number(petFee),

          max_dogs:
            Number(maxDogs),

          lease_defaults:
            leaseDefaults
        }
      );

      message(
        propertySettingsMessage,
        "Property settings saved."
      );

      await loadProperties();
      renderPropertySettings();

    } catch (err) {
      message(
        propertySettingsMessage,
        err.message,
        true
      );
    } finally {
      button.disabled = false;
    }
  }
);



document.addEventListener(
  "wheel",
  event => {
    if (
      document.activeElement === event.target &&
      event.target.matches(
        '[data-rate-weekly], [data-rate-nightly], [name="weekly_price"], [name="nightly_price"]'
      )
    ) {
      event.target.blur();
    }
  },
  { passive: true }
);




rateStayRule.addEventListener(
  "change",
  () => {
    const minimum =
      ratePeriodForm.elements.minimum_nights;

    if (rateStayRule.value === "weekly") {
      minimum.value = "7";
    } else if (rateStayRule.value === "monthly") {
      minimum.value = "28";
    } else if (Number(minimum.value) >= 7) {
      minimum.value = "2";
    }

    syncRateEditorFields();
    updateRateEditorSummary();
  }
);


ratePeriodForm.addEventListener(
  "click",
  event => {
    const modeButton =
      event.target.closest("[data-rate-mode]");

    if (!modeButton) {
      return;
    }

    const mode = modeButton.dataset.rateMode;
    ratePeriodForm.elements.blocked.checked =
      mode === "blocked";
    rateStayRule.value =
      mode === "weekly" || mode === "monthly"
        ? mode
        : "flexible";
    rateStayRule.dispatchEvent(
      new Event("change", { bubbles: true })
    );
  }
);


ratePeriodForm.addEventListener(
  "input",
  updateRateEditorSummary
);


rateProperty.addEventListener(
  "change",
  () => {
    if (pricingCalendarProperty) {
      pricingCalendarProperty.value =
        rateProperty.value;
    }
    renderRatePeriods();
    updateRateEditorSummary();
  }
);


document
  .getElementById("rateEditorCancel")
  ?.addEventListener(
    "click",
    () => resetRateEditor()
  );


document
  .getElementById("rateEditorClear")
  ?.addEventListener(
    "click",
    () => resetRateEditor()
  );


document
  .getElementById("pricingShowPast")
  ?.addEventListener(
    "change",
    renderRatePeriods
  );


pricingCalendarProperty?.addEventListener(
  "change",
  () => {
    rateProperty.value =
      pricingCalendarProperty.value;
    if (currentRateEditId) {
      resetRateEditor();
    }
    renderRatePeriods();
  }
);


pricingCalendarPrev?.addEventListener(
  "click",
  () => {
    pricingCalendarDate =
      new Date(
        pricingCalendarDate.getFullYear(),
        pricingCalendarDate.getMonth() - 1,
        1
      );
    renderPricingCalendar();
  }
);


pricingCalendarNext?.addEventListener(
  "click",
  () => {
    pricingCalendarDate =
      new Date(
        pricingCalendarDate.getFullYear(),
        pricingCalendarDate.getMonth() + 1,
        1
      );
    renderPricingCalendar();
  }
);


pricingCalendarToday?.addEventListener(
  "click",
  () => {
    const today = new Date();
    pricingCalendarDate =
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      );
    renderPricingCalendar();
  }
);


pricingCalendarJump?.addEventListener(
  "change",
  () => {
    if (!pricingCalendarJump.value) {
      return;
    }

    const [year, month] =
      pricingCalendarJump.value
        .split("-")
        .map(Number);

    pricingCalendarDate =
      new Date(year, month - 1, 1);
    renderPricingCalendar();
  }
);


pricingCalendar?.addEventListener(
  "click",
  event => {
    const day =
      event.target.closest("[data-pricing-date]");

    if (!day) {
      return;
    }

    const rateId =
      day.dataset.pricingRateId;

    if (rateId) {
      loadRateIntoEditor(
        currentRatePeriods.find(
          period => String(period.id) === String(rateId)
        )
      );
      return;
    }

    const mode = rateEditorMode();
    resetRateEditor();
    rateProperty.value =
      pricingCalendarProperty.value;
    ratePeriodForm.elements.blocked.checked =
      mode === "blocked";
    rateStayRule.value =
      mode === "weekly" || mode === "monthly"
        ? mode
        : "flexible";
    syncRateEditorFields();

    const startDate =
      day.dataset.pricingDate;
    const endDate =
      parseDate(startDate);
    const daysToAdd =
      mode === "weekly"
        ? 7
        : mode === "monthly"
          ? 30
          : 1;

    endDate.setDate(
      endDate.getDate() + daysToAdd
    );

    ratePeriodForm.elements.start_date.value =
      startDate;
    ratePeriodForm.elements.end_date.value =
      isoDate(endDate);
    updateRateEditorSummary();

    ratePeriodForm.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    const priceField =
      mode === "weekly"
        ? ratePeriodForm.elements.weekly_price
        : mode === "monthly"
          ? ratePeriodForm.elements.monthly_price
          : ratePeriodForm.elements.nightly_price;

    if (mode !== "blocked") {
      priceField.focus();
    }
  }
);





ratePeriodForm.addEventListener(
  "submit",
  async event => {
    event.preventDefault();

    ratePeriodMessage.className = "";
    ratePeriodMessage.textContent = "";

    const form =
      new FormData(ratePeriodForm);
    const startDate =
      form.get("start_date");
    const endDate =
      form.get("end_date");
    const stayRule =
      form.get("stay_rule");
    const mode =
      rateEditorMode();

    try {
      validateRateDates(
        stayRule,
        startDate,
        endDate
      );
    } catch (err) {
      message(
        ratePeriodMessage,
        err.message,
        true
      );
      return;
    }

    const weekly =
      form.get("weekly_price");
    const monthly =
      form.get("monthly_price");
    const nightly =
      form.get("nightly_price");
    const blocked =
      mode === "blocked";

    const missingPrice =
      !blocked && (
        (mode === "weekly" && !weekly) ||
        (mode === "monthly" && !monthly) ||
        (mode === "flexible" && !nightly)
      );

    if (missingPrice) {
      message(
        ratePeriodMessage,
        `Enter a ${mode === "weekly" ? "weekly" : mode === "monthly" ? "monthly" : "nightly"} price.`,
        true
      );
      return;
    }

    const changes = {
      property_id:
        form.get("property_id"),
      start_date:
        startDate,
      end_date:
        endDate,
      weekly_price:
        mode === "weekly"
          ? wholeDollarRate(weekly)
          : null,
      monthly_price:
        mode === "monthly"
          ? wholeDollarRate(monthly)
          : null,
      nightly_price:
        mode === "flexible"
          ? wholeDollarRate(nightly)
          : null,
      stay_rule:
        stayRule,
      minimum_nights:
        blocked
          ? 1
          : mode === "weekly"
            ? 7
            : mode === "monthly"
              ? 28
              : Number(
                  form.get("minimum_nights") ||
                  1
                ),
      blocked,
      notes:
        form.get("notes") ||
        null
    };

    try {
      if (currentRateEditId) {
        await updateRatePeriod(
          currentRateEditId,
          changes
        );
        message(
          ratePeriodMessage,
          "Pricing updated."
        );
      } else {
        await createRatePeriod(changes);
        message(
          ratePeriodMessage,
          "New pricing saved."
        );
      }

      await loadRatePeriods();
      resetRateEditor();
      renderRatePeriods();

    } catch (err) {
      message(
        ratePeriodMessage,
        err.message,
        true
      );
    }
  }
);


ratePeriodsList.addEventListener(
  "click",
  async event => {
    const button =
      event.target.closest(
        "button[data-rate-action]"
      );

    if (!button) {
      return;
    }

    const card =
      button.closest("[data-rate-id]");
    const id =
      card.dataset.rateId;
    const action =
      button.dataset.rateAction;
    const period =
      currentRatePeriods.find(
        item => String(item.id) === String(id)
      );

    if (action === "edit") {
      loadRateIntoEditor(period);
      return;
    }

    if (action !== "delete") {
      return;
    }

    const confirmed =
      window.confirm(
        "Delete this saved pricing?"
      );

    if (!confirmed) {
      return;
    }

    try {
      button.disabled = true;
      await deleteRatePeriod(id);

      if (
        String(currentRateEditId) ===
        String(id)
      ) {
        resetRateEditor();
      }

      message(
        ratePeriodMessage,
        "Pricing deleted."
      );

      await loadRatePeriods();
      renderRatePeriods();

    } catch (err) {
      message(
        ratePeriodMessage,
        err.message,
        true
      );
    } finally {
      button.disabled = false;
    }
  }
);




document.addEventListener(
  "input",
  event => {
    if (
      event.target.matches(
        "[data-payment-due-amount]"
      )
    ) {
      refreshScheduleArithmetic(
        event.target.closest(
          "[data-id]"
        )
      );
    }
  }
);




document.addEventListener(
  "click",
  async event => {
    const button = event.target.closest(
      "button[data-reservation-document-action]"
    );

    if (!button) {
      return;
    }

    const action = button.dataset.reservationDocumentAction;
    const reservationCard = button.closest("[data-id]");

    if (!reservationCard) {
      return;
    }

    button.disabled = true;

    try {
      if (action === "upload") {
        const file = reservationCard.querySelector(
          "[data-reservation-document-file]"
        )?.files?.[0];
        const label = reservationCard.querySelector(
          "[data-reservation-document-label]"
        )?.value || "";
        const description = reservationCard.querySelector(
          "[data-reservation-document-description]"
        )?.value || "";

        await uploadReservationDocument(
          reservationCard.dataset.id,
          file,
          label,
          description
        );

        message(portalMessage, "Document uploaded.");
        await refresh();
        return;
      }

      const row = button.closest("[data-reservation-document-id]");
      const document = currentReservationDocuments.find(
        item => String(item.id) === String(row?.dataset.reservationDocumentId)
      );

      if (!document) {
        throw new Error("Document could not be found.");
      }

      if (action === "open") {
        await openReservationDocument(document);
        button.disabled = false;
        return;
      }

      if (action === "delete") {
        if (!window.confirm(`Delete “${document.label}”?`)) {
          button.disabled = false;
          return;
        }

        await deleteReservationDocument(document);
        message(portalMessage, "Document deleted.");
        await refresh();
      }
    } catch (error) {
      message(portalMessage, error.message, true);
      button.disabled = false;
    }
  }
);



document.addEventListener(
  "click",
  async event => {
    const button = event.target.closest(
      "button[data-payment-history-action='save']"
    );

    if (!button) {
      return;
    }

    const row = button.closest("[data-payment-id]");

    if (!row) {
      return;
    }

    button.disabled = true;

    try {
      await updateManualPayment(
        row.dataset.paymentId,
        row.dataset.paymentReservationId,
        row.querySelector("[data-payment-history-amount]").value,
        row.querySelector("[data-payment-history-method]").value,
        row.querySelector("[data-payment-history-date]").value
      );

      message(
        portalMessage,
        "Payment changes saved."
      );

      await refresh();
    } catch (error) {
      message(
        portalMessage,
        error.message,
        true
      );
      button.disabled = false;
    }
  }
);



document.addEventListener(
  "click",
  event => {
    const useRemaining =
      event.target.closest(
        "[data-use-remaining]"
      );


    if (!useRemaining) {
      return;
    }


    const card =
      useRemaining.closest(
        "[data-id]"
      );


    const reservationId =
      card.dataset.id;


    const reservation =
      currentReservations.find(
        item =>
          item.id ===
          reservationId
      );


    if (!reservation) {
      return;
    }


    const visibleScheduled =
      visibleScheduledTotal(
        card
      );


    const remaining =
      Math.max(
        0,
        Number(
          reservation.amount_due ||
          0
        ) -
        visibleScheduled
      );


    const amountInput =
      card.querySelector(
        "[data-new-payment-amount]"
      );


    if (amountInput) {
      amountInput.value =
        remaining.toFixed(2);


      amountInput.focus();
    }
  }
);




document.addEventListener(
  "click",
  async event => {
    const scheduleAction =
      event.target.closest(
        "[data-payment-schedule-action]"
      );


    if (scheduleAction) {
      const row =
        scheduleAction.closest(
          "[data-payment-schedule-id]"
        );


      const id =
        row.dataset.paymentScheduleId;


      try {
        scheduleAction.disabled =
          true;


        if (
          scheduleAction.dataset.paymentScheduleAction ===
          "delete"
        ) {
          if (
            !window.confirm(
              "Delete this scheduled payment?"
            )
          ) {
            scheduleAction.disabled =
              false;
            return;
          }


          await deletePaymentScheduleItem(
            id
          );
        } else {
          const label =
            row.querySelector(
              "[data-payment-label]"
            ).value.trim();


          const amount =
            Number(
              row.querySelector(
                "[data-payment-due-amount]"
              ).value
            );


          const dueDate =
            row.querySelector(
              "[data-payment-due-date]"
            ).value;


          if (
            !label ||
            !amount ||
            amount <= 0 ||
            !dueDate
          ) {
            throw new Error(
              "Enter a label, amount, and due date."
            );
          }


          const card =
            row.closest(
              "[data-id]"
            );


          const reservationId =
            card.dataset.id;


          const reservation =
            currentReservations.find(
              item =>
                item.id ===
                reservationId
            );


          const otherScheduled =
            scheduleForReservation(
              reservationId
            )
              .filter(
                item =>
                  item.id !== id
              )
              .reduce(
                (
                  total,
                  item
                ) =>
                  total +
                  Number(
                    item.amount_due ||
                    0
                  ),
                0
              );


          const maxAllowed =
            Math.max(
              0,
              Number(
                reservation.amount_due ||
                0
              ) -
              otherScheduled
            );


          if (
            amount >
            maxAllowed
          ) {
            throw new Error(
              `That installment is too large. The maximum for this installment is ${formatMoney(maxAllowed)}.`
            );
          }


          await updatePaymentScheduleItem(
            id,
            {
              label,
              amount_due:
                amount,
              due_date:
                dueDate
            }
          );
        }


        await refresh();


      } catch (err) {
        message(
          portalMessage,
          err.message,
          true
        );
      } finally {
        scheduleAction.disabled =
          false;
      }


      return;
    }


    const addSchedule =
      event.target.closest(
        'button[data-action="add-payment-schedule"]'
      );


    if (addSchedule) {
      const card =
        addSchedule.closest(
          "[data-id]"
        );


      const reservationId =
        card.dataset.id;


      const label =
        card.querySelector(
          "[data-new-payment-label]"
        ).value.trim();


      const amount =
        Number(
          card.querySelector(
            "[data-new-payment-amount]"
          ).value
        );


      const dueDate =
        card.querySelector(
          "[data-new-payment-date]"
        ).value;


      try {
        addSchedule.disabled =
          true;


        if (
          !label ||
          !amount ||
          amount <= 0 ||
          !dueDate
        ) {
          throw new Error(
            "Enter a label, amount, and due date."
          );
        }


        const reservation =
          currentReservations.find(
            item =>
              item.id ===
              reservationId
          );


        const remaining =
          unscheduledAmount(
            reservation
          );


        if (
          amount >
          remaining
        ) {
          throw new Error(
            `That installment is larger than the remaining unscheduled amount of ${formatMoney(remaining)}.`
          );
        }


        await createPaymentScheduleItem({
          reservation_id:
            reservationId,
          label,
          amount_due:
            amount,
          due_date:
            dueDate,
          reminder_days_before:
            3
        });


        await refresh();


      } catch (err) {
        message(
          portalMessage,
          err.message,
          true
        );
      } finally {
        addSchedule.disabled =
          false;
      }


      return;
    }
  }
);




if (photoProperty) {
  photoProperty.addEventListener(
    "change",
    () => {
      photoManagerMessage.className = "";
      photoManagerMessage.textContent = "";
      renderPhotoManager();
    }
  );
}


if (uploadPhotosButton) {
  uploadPhotosButton.addEventListener(
    "click",
    async () => {
      const propertyId =
        selectedPhotoPropertyId();

      const files =
        Array.from(
          photoFiles?.files || []
        );

      if (!propertyId) {
        message(
          photoManagerMessage,
          "Choose a property first.",
          true
        );
        return;
      }

      if (!files.length) {
        message(
          photoManagerMessage,
          "Choose at least one photo to upload.",
          true
        );
        return;
      }

      try {
        uploadPhotosButton.disabled = true;
        uploadPhotosButton.textContent =
          "Uploading…";

        const existing =
          photosForProperty(propertyId);

        let nextOrder =
          existing.length;

        let needsPrimary =
          !existing.some(
            photo => photo.is_primary
          );

        for (const file of files) {
          await uploadPhotoFile(
            propertyId,
            file,
            nextOrder,
            needsPrimary
          );

          nextOrder += 1;
          needsPrimary = false;
        }

        if (photoFiles) {
          photoFiles.value = "";
        }

        await loadPropertyPhotos();
        renderPhotoManager();

        message(
          photoManagerMessage,
          `${files.length} photo${files.length === 1 ? "" : "s"} uploaded.`
        );

      } catch (err) {
        message(
          photoManagerMessage,
          err.message,
          true
        );
      } finally {
        uploadPhotosButton.disabled = false;
        uploadPhotosButton.textContent =
          "Upload selected photos";
      }
    }
  );
}


if (photoGrid) {
  photoGrid.addEventListener(
    "click",
    async event => {
      const button =
        event.target.closest(
          "button[data-photo-action]"
        );

      if (!button) {
        return;
      }

      const card =
        button.closest(
          "[data-photo-id]"
        );

      const photo =
        currentPropertyPhotos.find(
          item =>
            item.id ===
              card?.dataset.photoId
        );

      if (!photo) {
        return;
      }

      const action =
        button.dataset.photoAction;

      try {
        button.disabled = true;

        if (action === "primary") {
          await setPrimaryPhoto(photo);
        }

        if (
          action === "up" ||
          action === "down"
        ) {
          await movePhoto(
            photo,
            action
          );
        }

        if (action === "delete") {
          if (
            !window.confirm(
              "Delete this photo?"
            )
          ) {
            button.disabled = false;
            return;
          }

          const wasPrimary =
            photo.is_primary;

          await deleteStoredPhoto(photo);
          await loadPropertyPhotos();

          if (wasPrimary) {
            const remaining =
              photosForProperty(
                photo.property_id
              );

            if (remaining.length) {
              await setPrimaryPhoto(
                remaining[0]
              );
            }
          }
        }

        await loadPropertyPhotos();
        renderPhotoManager();

      } catch (err) {
        message(
          photoManagerMessage,
          err.message,
          true
        );
      }
    }
  );
}


document.addEventListener(
  "click",
  event => {
    const viewButton =
      event.target.closest(
        "[data-owner-view]"
      );


    if (viewButton) {
      showOwnerView(
        viewButton.dataset.ownerView
      );
      return;
    }


    const reviewButton =
      event.target.closest(
        "[data-dashboard-review]"
      );


    if (reviewButton) {
      showOwnerView(
        "pending"
      );


      const id =
        reviewButton.dataset.dashboardReview;


      window.setTimeout(
        () => {
          const card =
            pendingReservationList
              .querySelector(
                `[data-id="${id}"]`
              );


          if (card) {
            card.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          }
        },
        100
      );
    }
  }
);






toggleBrokerageFields();




if (token) {
  showPortal();
}
