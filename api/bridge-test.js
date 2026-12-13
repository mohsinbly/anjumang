
export default async function handler(req, res) {
  try {
    const url =
      "https://script.google.com/macros/s/AKfycbzNPsZ4O1jWFw2kqrVYwCkfD7BE3H_JBXZAGs4JfOP_HN8DElBggbG0Funv1nZahDDk/exec?action=health";

    const response = await fetch(url, {
      method: "GET",
      redirect: "follow"
    });

    const body = await response.text();

    return res.status(response.ok ? 200 : response.status).json({
      ok: response.ok,
      bridge: "Vercel",
      backend_status: response.status,
      backend_response: body
    });
  } catch (error) {
    return res.status(502).json({
      ok: false,
      bridge: "Vercel",
      error: error.message
    });
  }
}
