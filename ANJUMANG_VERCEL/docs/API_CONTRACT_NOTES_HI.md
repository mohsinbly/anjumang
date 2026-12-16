# API Contract Notes — user-provided ZIP captures

यह नोट्स user द्वारा दिए गए browser Network captures और frontend bundle की जाँच से तैयार किए गए हैं। Captured passwords, cookies, session IDs, x-auth-token values और full ration-card/mobile values को इस package में शामिल नहीं किया गया है।

## Login
- Frontend bundle में login request `/api/auth/fps/login` पर जाती है।
- JSON body: `{ fpsId, password }`.
- Frontend login response से `token` property मिले तो उसे `x-auth-token` में भेजता है।
- Registration capture में `Set-Cookie: connect.sid=...` दिखता है। Login response में cookie/token दोनों में से जो वैध रूप में मिले, backend उन्हें session में रखता है।
- `/api/auth/me` authenticated session की जाँच करता है।

## FPS
- `GET /api/fps-active/check/{fpsId}` target FPS status check के लिए capture में मौजूद है।

## Non-Transaction
- Capture में `POST /api/suchi/non-transactions` है।
- Initial multipart fields: `fpsId`, `month`, `year`.
- Partial response में `isPartial`, `batchId`, `batchIndex`, `batchToken`, `remainingBatches` मिलते हैं।
- Next batch multipart fields: `fpsId`, `month`, `year`, `batchId`, `batchIndex`, `batchToken`, `batchCardsJson`.
- `batchCardsJson` में अगली batch के cards JSON array के रूप में भेजे जाते हैं।
- Response में `rows`, `keyRegisterCount`, `nonTxnCount`, `portedCount`, `mismatchCount`, `checkedCount` आदि fields दिखे।
- Sample capture में दो batches के counters को जोड़कर final counts निकाले गए: 25 + 11 non-transaction rows = 36. Implementation counters को batches के बीच accumulate करती है और rows count से validate करती है।

## Output safety
- Upstream response में `fullRc` और `mobile` भी थे। इस application का normal output केवल `maskedRc` रखता है; `fullRc` और `mobile` drop किए जाते हैं।

## Unverified
- Session refresh/renew endpoint capture में नहीं मिला।
- Login response के exact cookie lifetime और token rotation behavior का live test नहीं हुआ।
- Batch protocol sample में प्रमाणित है; विभिन्न FPS/months पर behavior अलग हो सकता है।
- सभी endpoints के original server-side source code उपलब्ध नहीं हैं।
