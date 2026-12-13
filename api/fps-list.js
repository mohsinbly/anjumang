
/**
 * ANJUMANG - FPS Master list proxy
 * Vercel API: /api/fps-list
 */

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzNPsZ4O1jWFw2kqrVYwCkfD7BE3H_JBXZAGs4JfOP_HN8DElBggbG0Funv1nZahDDk/exec";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.ANJUMANG_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      error: "ANJUMANG_API_KEY is missing"
    });
  }

  try {
    const url = new URL(APPS_SCRIPT_URL);
    url.searchParams.set("action", "listFps");
    url.searchParams.set("apiKey", apiKey);

    const response = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow",
      headers: { Accept: "application/json" }
    });

    const body = await response.text();
    const data = JSON.parse(body);

    if (!response.ok || data.ok !== true) {
      return res.status(502).json({
        ok: false,
        error: data.error || "FPS list request failed"
      });
    }

    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json(data);

  } catch (error) {
    return res.status(502).json({
      ok: false,
      error: "Could not reach Apps Script",
      details: error.message
    });
  }
}
