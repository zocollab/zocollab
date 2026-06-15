// Supabase "Send SMS" Auth Hook -> Fast2SMS.
//
// Supabase Auth POSTs { user, sms } here whenever it needs to deliver a phone OTP.
// We verify the webhook signature, then forward the code to Fast2SMS.
//
// NOTE: Supabase "test phone numbers" never reach this hook — Auth short-circuits and
// accepts the fixed code, so the flow is testable even before Fast2SMS DLT is approved.
//
// Required Edge Function secrets:
//   FAST2SMS_API_KEY      - your Fast2SMS API key
//   SEND_SMS_HOOK_SECRET  - the secret Supabase shows when you create the Send SMS hook
//                           (arrives as "v1,whsec_..."; we strip the prefix)
// Optional:
//   FAST2SMS_OTP_ID       - a DLT-approved OTP template id; if set, the dedicated OTP
//                           route is used instead of the quick (route=q) route.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { Webhook } from "https://esm.sh/standardwebhooks@1.0.0";

const FAST2SMS_API_KEY = Deno.env.get("FAST2SMS_API_KEY");
const SEND_SMS_HOOK_SECRET = Deno.env.get("SEND_SMS_HOOK_SECRET");
const FAST2SMS_OTP_ID = Deno.env.get("FAST2SMS_OTP_ID");

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function sendViaFast2sms(mobile: string, otp: string) {
  if (FAST2SMS_OTP_ID) {
    // Dedicated OTP route — needs a DLT-approved OTP template id.
    return fetch("https://www.fast2sms.com/dev/otp/send", {
      method: "POST",
      headers: { authorization: FAST2SMS_API_KEY!, "content-type": "application/json" },
      body: JSON.stringify({ mobile, otp, otp_id: FAST2SMS_OTP_ID }),
    });
  }
  // Quick transactional route.
  return fetch("https://www.fast2sms.com/dev/bulkV2", {
    method: "POST",
    headers: { authorization: FAST2SMS_API_KEY!, "content-type": "application/json" },
    body: JSON.stringify({
      route: "q",
      message: `${otp} is your ZoCollab verification code. Do not share it with anyone.`,
      language: "english",
      numbers: mobile,
    }),
  });
}

Deno.serve(async (req) => {
  if (!FAST2SMS_API_KEY || !SEND_SMS_HOOK_SECRET) {
    return json(
      { error: { http_code: 500, message: "SMS hook not configured (set FAST2SMS_API_KEY and SEND_SMS_HOOK_SECRET)." } },
      500,
    );
  }

  const payload = await req.text();
  const headers = Object.fromEntries(req.headers);

  // 1. Verify the request genuinely came from Supabase Auth.
  let user: { phone?: string };
  let sms: { otp?: string };
  try {
    const wh = new Webhook(SEND_SMS_HOOK_SECRET.replace("v1,whsec_", ""));
    ({ user, sms } = wh.verify(payload, headers) as { user: { phone: string }; sms: { otp: string } });
  } catch (_err) {
    return json({ error: { http_code: 401, message: "Invalid webhook signature." } }, 401);
  }

  const otp = sms?.otp;
  // Fast2SMS wants a bare 10-digit Indian number (drop +91 / country code).
  const mobile = (user?.phone ?? "").replace(/\D/g, "").slice(-10);
  if (!otp || mobile.length !== 10) {
    return json(
      { error: { http_code: 400, message: "Missing OTP or unsupported phone number (expected a 10-digit Indian number)." } },
      400,
    );
  }

  // 2. Forward to Fast2SMS.
  try {
    const res = await sendViaFast2sms(mobile, otp);
    const body = (await res.json().catch(() => ({}))) as { return?: boolean; message?: unknown };
    // Log Fast2SMS's actual reply so delivery failures (DND/DLT) are visible in logs.
    console.log("fast2sms_response", res.status, JSON.stringify(body));
    if (!res.ok || body?.return === false) {
      return json({ error: { http_code: 502, message: `Fast2SMS error: ${JSON.stringify(body?.message ?? res.status)}` } }, 502);
    }
  } catch (err) {
    return json({ error: { http_code: 502, message: `Fast2SMS request failed: ${String((err as Error)?.message ?? err)}` } }, 502);
  }

  // 3. Success — empty 200 body signals "sent".
  return json({}, 200);
});
