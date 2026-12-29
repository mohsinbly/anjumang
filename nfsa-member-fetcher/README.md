# UP NFSA Dashboard — India Edition

## Location and timezone
- Dashboard display location: Uttar Pradesh, India
- Timezone: `Asia/Kolkata` (IST, UTC+05:30)
- Vercel function region: `bom1` (Mumbai)

Note: Vercel region controls where the function executes. It does **not** guarantee that the public outbound IP is Indian or that NFSA will allow the request.

## Project structure
```text
api/
  __init__.py
  nfsa.py
  towns.py
  shops.py
  cards.py
public/
  index.html
requirements.txt
.python-version
vercel.json
```

## Deploy
1. Upload the folder contents to a GitHub repository.
2. Import the repository into Vercel.
3. Deploy with the default project settings.
4. Test:
   - `/api/towns?val=MSMxNDY=`
   - `/api/shops?val=<town_val>`
   - `/api/cards?val=<phh_or_aay_val>&type=PHH`

For local development install Vercel CLI and run `vercel dev`.

## Important
- Each API request creates a fresh `requests.Session()` and establishes the ASP.NET session.
- Card numbers are kept as strings to preserve leading zeros and avoid numeric conversion.
- If Vercel returns `502`, inspect the JSON `stage` and `error`. `session`, `redirect`, `fetch`, and `parse` identify the failing layer.
- NFSA may change its HTML, throttle requests, or restrict cloud-provider IPs. A successful local fetch does not guarantee Vercel connectivity.
- Use this only for data you are authorized to access. Avoid publishing or sharing personal ration-card data unnecessarily.
