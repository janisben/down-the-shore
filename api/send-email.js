import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

async function requireOwner(req) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ")
    ? auth.slice(7).trim()
    : "";

  if (!token) {
    throw Object.assign(
      new Error("Owner authentication required."),
      { statusCode: 401 }
    );
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data?.user) {
    throw Object.assign(
      new Error("Owner session is invalid or expired."),
      { statusCode: 401 }
    );
  }
}

async function updatePropertySettings(req, res) {
  await requireOwner(req);

  const id = String(req.body?.id || "").trim();
  const changes = req.body?.changes;

  if (!id || !changes || typeof changes !== "object" || Array.isArray(changes)) {
    return res.status(400).json({
      error: "Valid property settings are required.",
    });
  }

  const allowedChanges = {};

  if ("cleaning_fee" in changes) {
    allowedChanges.cleaning_fee = Number(changes.cleaning_fee);
  }

  if ("pet_fee" in changes) {
    allowedChanges.pet_fee = Number(changes.pet_fee);
  }

  if ("max_dogs" in changes) {
    allowedChanges.max_dogs = Number(changes.max_dogs);
  }

  if (
    changes.lease_defaults &&
    typeof changes.lease_defaults === "object" &&
    !Array.isArray(changes.lease_defaults)
  ) {
    allowedChanges.lease_defaults = changes.lease_defaults;
  }

  if (!Object.keys(allowedChanges).length) {
    return res.status(400).json({
      error: "No supported property settings were provided.",
    });
  }

  const { data, error } = await supabase
    .from("properties")
    .update(allowedChanges)
    .eq("id", id)
    .select("id,name,cleaning_fee,pet_fee,max_dogs,lease_defaults")
    .single();

  if (error) {
    throw error;
  }

  return res.status(200).json({ property: data });
}

async function mutateRatePeriod(req, res) {
  await requireOwner(req);

  const action = String(req.body?.action || "");
  const id = String(req.body?.id || "").trim();
  const source =
    action === "create-rate-period"
      ? req.body?.data
      : req.body?.changes;

  const allowedFields = [
    "property_id",
    "start_date",
    "end_date",
    "weekly_price",
    "nightly_price",
    "stay_rule",
    "minimum_nights",
    "blocked",
    "notes",
  ];

  const values = {};

  if (source && typeof source === "object" && !Array.isArray(source)) {
    allowedFields.forEach((field) => {
      if (field in source) {
        values[field] = source[field];
      }
    });
  }

  if (action === "create-rate-period") {
    if (!Object.keys(values).length) {
      return res.status(400).json({
        error: "Valid pricing information is required.",
      });
    }

    const { data, error } = await supabase
      .from("rate_periods")
      .insert(values)
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return res.status(200).json({ ratePeriod: data });
  }

  if (!id) {
    return res.status(400).json({
      error: "A rate period is required.",
    });
  }

  if (action === "update-rate-period") {
    if (!Object.keys(values).length) {
      return res.status(400).json({
        error: "Valid pricing changes are required.",
      });
    }

    values.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from("rate_periods")
      .update(values)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return res.status(200).json({ ratePeriod: data });
  }

  if (action === "delete-rate-period") {
    const { data, error } = await supabase
      .from("rate_periods")
      .delete()
      .eq("id", id)
      .select("id")
      .single();

    if (error) {
      throw error;
    }

    return res.status(200).json({ deleted: data.id });
  }

  return res.status(400).json({
    error: "Unsupported pricing action.",
  });
}

async function updateReservationData(req, res) {
  await requireOwner(req);

  const id = String(req.body?.id || "").trim();
  const changes = req.body?.changes;

  if (!id || !changes || typeof changes !== "object" || Array.isArray(changes)) {
    return res.status(400).json({
      error: "Valid reservation changes are required.",
    });
  }

  const safeChanges = { ...changes };
  delete safeChanges.id;
  delete safeChanges.created_at;

  if (!Object.keys(safeChanges).length) {
    return res.status(400).json({
      error: "No reservation changes were provided.",
    });
  }

  const { data, error } = await supabase
    .from("reservations")
    .update(safeChanges)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return res.status(200).json({ reservation: data });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const action = String(req.body?.action || "");

    if (
      [
        "create-rate-period",
        "update-rate-period",
        "delete-rate-period",
      ].includes(action)
    ) {
      return await mutateRatePeriod(req, res);
    }

    if (action === "update-reservation") {
      return await updateReservationData(req, res);
    }

    if (req.body?.id && req.body?.changes) {
      return await updatePropertySettings(req, res);
    }

    const { to, subject, html } = req.body || {};

    if (!to || !subject || !html) {
      return res.status(400).json({
        error: "Missing to, subject, or html",
      });
    }

    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({
        error: "RESEND_API_KEY is not configured",
      });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Down the Shore <bookings@mail.downtheshore.me>",
        to: [to],
        subject,
        html,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Resend error:", data);
      return res.status(response.status).json({
        error: "Email failed",
        details: data,
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("send-email error:", error);

    return res.status(error.statusCode || 500).json({
      error: error.message || "Internal server error",
    });
  }
}
