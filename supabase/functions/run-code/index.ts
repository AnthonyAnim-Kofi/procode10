// Edge Function: run-code
// Used by lesson code-runner challenges (src/lib/runCode.js → executeUserCode).
// SECURITY: All code execution is delegated to Piston (an isolated, properly
// sandboxed execution service). No user code is ever evaluated inside this
// function's runtime — local `new Function` / interpreter paths were removed
// because they allowed server-side sandbox escapes.
//   - HTML/CSS → passthrough (rendered client-side, never executed here)
//   - Everything else (JS, TS, Python, ...) → forwarded to Piston
//     (PISTON_API_BASE secret, defaults to the public emkc.org instance)
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import {
  buildExecutePayload,
  friendlyPistonUpstreamError,
  getLatestVersion,
  getPistonApiBase,
  MAX_CODE_BYTES,
  resolvePistonLanguage,
  type PistonExecuteResult,
} from "../_shared/run-code-piston.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

async function runOnPiston(language: string, code: string) {
  const pistonLang = resolvePistonLanguage(language);
  const version = await getLatestVersion(pistonLang);
  const base = getPistonApiBase();
  const payload = buildExecutePayload(pistonLang, version, code);

  let res: Response;
  try {
    res = await fetch(`${base}/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    return json({
      error:
        "Could not reach the code execution service. " +
        "Set the PISTON_API_BASE secret to a working Piston instance. " +
        `(${(e as Error).message})`,
    }, 503);
  }

  if (!res.ok) {
    const text = await res.text();
    return json({ error: friendlyPistonUpstreamError(`Piston ${res.status}: ${text.slice(0, 400)}`) }, 502);
  }

  const result = (await res.json()) as PistonExecuteResult & { message?: string };
  if (result?.message && !result?.run) {
    return json({ error: friendlyPistonUpstreamError(`Piston: ${result.message}`) }, 400);
  }
  return json({
    stdout: result.run?.stdout ?? "",
    stderr: result.run?.stderr ?? result.compile?.stderr ?? "",
    exitCode: result.run?.code ?? null,
    language: result.language ?? pistonLang,
    version: result.version ?? version,
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: { language?: string; code?: string };
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON body" }, 400); }

  const language = (body.language || "").toLowerCase().trim();
  const code = body.code ?? "";
  if (!language) return json({ error: "language is required" }, 400);
  if (typeof code !== "string") return json({ error: "code must be a string" }, 400);
  if (new TextEncoder().encode(code).length > MAX_CODE_BYTES) {
    return json({ error: `Code exceeds ${MAX_CODE_BYTES} byte limit` }, 400);
  }

  // HTML/CSS are never executed server-side — returned as-is for client rendering.
  if (["html", "css", "html/css"].includes(language)) {
    return json({ stdout: code, stderr: "", exitCode: 0, language, version: "passthrough" });
  }

  // Everything else (including JS/TS/Python) runs in the isolated Piston sandbox.
  return await runOnPiston(language, code);
});
