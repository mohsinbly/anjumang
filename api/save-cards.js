
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzNPsZ4O1jWFw2kqrVYwCkfD7BE3H_JBXZAGs4JfOP_HN8DElBggbG0Funv1nZahDDk/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      error: "API_KEY missing"
    });
  }

  try {
    const { fpsId, month, year, records } = req.body || {};

    if (!fpsId || !month || !year || !Array.isArray(records)) {
      return res.status(400).json({
        ok: false,
        error: "fpsId, month, year and records[] required"
      });
    }

    if (records.length > 1000) {
      return res.status(400).json({
        ok: false,
        error: "Maximum 1000 records allowed"
      });
    }

    // केवल आवश्यक और Masked RC वाले फ़ील्ड सेव होंगे।
    const safeRecords = records.map(r => ({
      sl: r.sl,
      name: r.name || "",
      fatherHusband: r.fatherHusband || "",
      motherName: r.motherName || "",
      maskedRc: r.maskedRc || "",
      scheme: r.scheme || "",
      schemeCode: r.schemeCode || "",
      units: r.units || 0,
      matched: Boolean(r.matched),
      ambiguous: Boolean(r.ambiguous),
      verifiedBySmartPds: Boolean(r.verifiedBySmartPds),
      source: "authorized-import"
    }));

    const upstream = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "saveCards",
        apiKey,
        fpsId: String(fpsId),
        month: String(month),
        year: String(year),
        records: safeRecords
      })
    });

    const data = await upstream.json();

    if (!upstream.ok || data.ok !== true) {
      return res.status(502).json({
        ok: false,
        error: data.error || "Apps Script save failed"
      });
    }

    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error.message
    });
  }
}
