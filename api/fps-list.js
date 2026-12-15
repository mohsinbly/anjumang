
/**
 * ANJUMANG - FPS Master API
 * Vercel API Route: /api/fps-list
 * Google Apps Script Backend v1.3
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

  // Read API_KEY from Vercel Environment Variables
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      error: "API_KEY is missing in Vercel"
    });
  }

  try {
    const url = new URL(APPS_SCRIPT_URL);

    url.searchParams.set("action", "listFps");
    url.searchParams.set("apiKey", apiKey);

    const response = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow",
      headers: {
        Accept: "application/json"
      }
    });

    const body = await response.text();

    let data;

    try {
      data = JSON.parse(body);
    } catch {
      return res.status(502).json({
        ok: false,
        error: "Apps Script returned invalid JSON",
        backend_status: response.status
      });
    }

    if (!response.ok || data.ok !== true) {
      return res.status(502).json({
        ok: false,
        error: data.error || "FPS API request failed",
        backend_status: response.status
      });
    }

    res.setHeader("Cache-Control", "no-store");

    return res.status(200).json({
      ok: true,
      total: Array.isArray(data.records)
        ? data.records.length
        : 0,
      records: data.records || []
    });

  } catch (error) {
    return res.status(502).json({
      ok: false,
      error: "Could not connect to Apps Script",
      details: error.message
    });
  }
}
