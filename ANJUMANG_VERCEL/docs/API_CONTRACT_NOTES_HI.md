# Removed upstream integration

यह build अब ANIMADHU SEWA के login या API contract पर निर्भर नहीं है। पुरानी API notes केवल इतिहास के लिए थीं; उन्हें runtime में इस्तेमाल नहीं किया जाता।

वर्तमान data source: user-provided SmartPDS Key Register endpoint capture. इसके request/response contract को `api/reports/generate.js` में लागू किया गया है। Live authentication/session acceptance अभी deployment पर सत्यापित करना बाकी है।
