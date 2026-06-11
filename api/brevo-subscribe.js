const BREVO_API_URL = "https://api.brevo.com/v3/contacts";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function parseListIds(rawValue) {
  return `${rawValue || ""}`
    .split(",")
    .map((value) => Number.parseInt(value.trim(), 10))
    .filter((value) => Number.isInteger(value) && value > 0);
}

function normalizeBody(body) {
  if (!body || typeof body !== "object") {
    return null;
  }

  return {
    firstName: typeof body.firstName === "string" ? body.firstName.trim() : "",
    email: typeof body.email === "string" ? body.email.trim().toLowerCase() : "",
    consentProduct: body.consentProduct === true,
    consentMarketing: body.consentMarketing === true,
    context: typeof body.context === "string" ? body.context.trim() : "",
    pageUrl: typeof body.pageUrl === "string" ? body.pageUrl.trim() : ""
  };
}

function buildBrevoPayload(payload) {
  const primaryListIds = parseListIds(process.env.BREVO_LIST_IDS);
  const marketingListIds = payload.consentMarketing
    ? parseListIds(process.env.BREVO_MARKETING_LIST_IDS)
    : [];
  const listIds = [...new Set([...primaryListIds, ...marketingListIds])];

  return {
    email: payload.email,
    attributes: {
      FIRSTNAME: payload.firstName || undefined,
      CONSENT_PRODUCT: payload.consentProduct,
      CONSENT_MARKETING: payload.consentMarketing,
      FORM_CONTEXT: payload.context || undefined,
      SOURCE_PAGE: payload.pageUrl || undefined
    },
    listIds: listIds.length ? listIds : undefined,
    updateEnabled: true
  };
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: "method_not_allowed" });
    return;
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    sendJson(res, 500, { error: "missing_brevo_api_key" });
    return;
  }

  const payload = normalizeBody(req.body);
  if (!payload) {
    sendJson(res, 400, { error: "invalid_payload" });
    return;
  }

  if (!payload.email) {
    sendJson(res, 400, { error: "missing_email" });
    return;
  }

  if (!EMAIL_REGEX.test(payload.email)) {
    sendJson(res, 400, { error: "invalid_email" });
    return;
  }

  if (!payload.consentProduct) {
    sendJson(res, 400, { error: "missing_required_consent" });
    return;
  }

  try {
    const brevoResponse = await fetch(BREVO_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "api-key": apiKey
      },
      body: JSON.stringify(buildBrevoPayload(payload))
    });

    if (!brevoResponse.ok) {
      const errorBody = await brevoResponse.text();
      console.error("Brevo contact upsert failed", brevoResponse.status, errorBody);
      sendJson(res, 502, { error: "brevo_upsert_failed" });
      return;
    }

    sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error("Brevo request failed", error);
    sendJson(res, 502, { error: "brevo_request_failed" });
  }
}
