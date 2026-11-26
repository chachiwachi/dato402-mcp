# dato402-mcp — Spain & EU official data for AI agents

[![MCP](https://img.shields.io/badge/MCP-server-blue)](https://modelcontextprotocol.io) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

MCP server that gives Claude, Cursor, ChatGPT and any MCP client access to **official Spanish and European open data**:
the **BOE** official gazette, the **BORME** company registry, **public tenders** in Spain (PLACSP) and across the EU (TED),
**grants** in Spain (BDNS) and from the EU (Funding & Tenders), **Catastro**, **CPI / rent updates**, **electricity and fuel prices**,
**Spanish tax ID / IBAN / EU VAT** validation, **ECB exchange rates**, holidays and domain security checks.

- **26 read-only tools**, JSON output with links to the official source.
- **No API key, no account.** Free tier: 20 calls per day per client.
- Unlimited use: every tool has an equivalent pay-per-call HTTP endpoint with [x402](https://x402.org) (USDC on Base) — see [dato402.com](https://dato402.com) and the [OpenAPI spec](https://dato402.com/openapi.json).

## Connect

### Remote (recommended, nothing to install)

Server URL: `https://dato402.com/mcp` (Streamable HTTP)

- **Claude (web / desktop):** Settings → Connectors → Add custom connector → `https://dato402.com/mcp`
- **Claude Code:** `claude mcp add --transport http dato402 https://dato402.com/mcp`
- **Cursor / VS Code / Windsurf** (`mcp.json`):
  ```json
  { "mcpServers": { "dato402": { "url": "https://dato402.com/mcp" } } }
  ```

### Local (stdio)

This repository is a zero-dependency stdio bridge to the remote server, for clients that only speak stdio. Requires Node.js 18+.

```json
{
  "mcpServers": {
    "dato402": { "command": "npx", "args": ["-y", "github:chachiwachi/dato402-mcp"] }
  }
}
```

Or clone it and run `node index.js`. With Docker: `docker build -t dato402-mcp . && docker run -i --rm dato402-mcp`.

Environment variable (optional): `DATO402_MCP_URL` — remote endpoint (default `https://dato402.com/mcp`).

## Tools

| Tool | Description |
|---|---|
| `spain_company_history` | Spanish company registry (BORME) history for a company: incorporation, directors and officers, capital changes, address, dissolution. Official Spain business register data with PDF links. |
| `spain_new_companies` | Newly incorporated Spanish companies from the official business register (BORME), filterable by province, dates and business activity keywords. Capital, address and corporate purpose. Sales leads. |
| `spain_company_filings_by_date` | All Spanish company registry (BORME) filings published on a date, filterable by province and filing type: dissolutions, insolvency, appointments, capital changes. |
| `spain_validate_tax_id` | Validate a Spanish tax ID (DNI, NIE, NIF or CIF) with the official check-digit algorithm. Returns document type, company legal form and validity. |
| `spain_postal_code` | Spanish postal code lookup: province, autonomous community (with ISO 3166-2 code) and whether it is the provincial capital. |
| `eu_vat_check` | EU VAT number validation against VIES (European Commission): checks if an intra-community VAT ID is active, with company name and address when the country publishes them. |
| `iban_validate` | IBAN validation for any country (ISO 13616 mod-97 check digits). Returns country, BBAN and, for Spain, bank and branch codes. |
| `ecb_currency_convert` | Currency conversion with official European Central Bank (ECB) euro reference exchange rates for about 30 currencies. |
| `website_security_audit` | Website security audit for a domain: HTTPS/TLS certificate, security headers, email spoofing protection (SPF, DMARC, DKIM) and DNS. A-F grade with actionable recommendations. |
| `ssl_certificate_check` | SSL/TLS certificate check for a domain: validity, issuer, covered names, expiry date and days left, TLS version and cipher. |
| `email_security_check` | Email security check for a domain: SPF, DMARC, DKIM, MTA-STS and TLS-RPT records with an A-F grade, problems found and fixes. |
| `http_security_headers` | HTTP security headers check for a website: HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy, with grade and advice. |
| `dns_lookup` | DNS lookup for a domain in one call: A, AAAA, CNAME, MX, NS, TXT, CAA and SOA records from public resolvers. |
| `domain_whois_rdap` | Domain registration lookup via RDAP (modern WHOIS): registrar, creation and expiry dates, status, nameservers and DNSSEC. gTLDs such as .com, .net, .org. |
| `public_holidays` | Public holidays for any country and year, national and regional, filterable by region ISO code (e.g. ES-MD for Madrid). |
| `business_days_between` | Business days calculator between two dates, excluding weekends and national and regional public holidays. For deadlines and delivery dates. |
| `spain_fuel_prices_nearby` | Cheapest fuel stations in Spain near coordinates, in a town or postal code, by fuel type (petrol 95/98, diesel, LPG, CNG, AdBlue). Official government prices updated every 30 minutes. Road trip planning. |
| `airport_search` | Airport search worldwide by IATA/ICAO code, city or name, or nearest airports to coordinates. Returns codes, type, country, coordinates, elevation and scheduled service. |
| `spain_cadastre_property` | Spanish land registry (Catastro) lookup by cadastral reference, coordinates or street address: property use, built area, year built, parcel area, building units and map link. Real estate data for Spain, no owner data. |
| `spain_cpi_rent_update` | Spain official inflation (CPI, INE) and rent update calculator: annual CPI or IRAV rental index for a month, updated rent amount, and CPI change between any two months since 1961. |
| `spain_electricity_price` | Spain hourly electricity price (PVPC regulated tariff) for today or tomorrow: average, min, max, cheapest and most expensive hours and best block of N consecutive hours for appliances or EV charging. |
| `spain_public_grants` | Spain public grants and subsidies search (BDNS national database) by keywords, government level and region: application window status (open, upcoming, closed), budget, eligible beneficiaries, sectors and official links. |
| `spain_public_tenders` | Spain public procurement tenders (official Public Sector Contracting Platform) by keywords, province or NUTS code, CPV code, contract type and amount. Open tenders sorted by deadline, with buyer, budget and official link. B2B leads. |
| `spain_official_gazette_boe` | Search Spain's Official State Gazette (BOE) from the last 4 months by keywords, section (laws and regulations, appointments, public job exams, other provisions, procurement notices, official announcements, Constitutional Court), ministry and dates. Title, section, issuing body and official HTML/PDF links. |
| `eu_funding_calls` | Open and upcoming European Union funding calls (Horizon Europe, Digital Europe, Erasmus+, EU4Health, Creative Europe, European Defence Fund...) by keywords, programme and status, sorted by deadline. Budget, number of grants, amount per project and EU Funding & Tenders portal link. |
| `eu_public_tenders_ted` | Open public procurement tenders across the EU (TED, Official Journal of the EU) by keywords, buyer country, CPV code and publication date, sorted by deadline. Original and English title, buyer, city, estimated value, CPV codes and official link. |

## Example prompts

- "Find open public tenders for software services in Madrid with a deadline this month."
- "Which EU Horizon Europe calls on hydrogen are open, and what is the budget per project?"
- "Show the BORME history of company X: incorporation, directors, capital changes."
- "What were today's cheapest electricity hours in Spain for charging an EV?"
- "Update a rent of 800 € with the IRAV index."
- "Is the EU VAT number ESA28015865 valid?"

## Data sources and licences

All data comes from official open-data sources and is returned with a link to the original:
Agencia Estatal BOE (BOE, BORME), Ministerio de Hacienda (Plataforma de Contratación del Sector Público), IGAE (BDNS),
Dirección General del Catastro, INE, Red Eléctrica (REE), Ministerio para la Transición Ecológica (fuel prices),
European Commission (VIES, Funding & Tenders), Publications Office of the EU (TED), European Central Bank, Nager.Date, OurAirports.
Reuse follows each source's open-data terms (e.g. Spanish Law 37/2007 and Commission Decision 2011/833/EU).
No personal-data search: the BORME is searchable by company only, and BOE sections with private individuals (court edicts, private notices) are excluded.

---

## En español

Servidor MCP con **datos oficiales de España y la UE** para agentes de IA: BOE, Registro Mercantil (BORME), licitaciones de España y de toda la UE,
subvenciones españolas y ayudas europeas, Catastro, IPC y actualización de alquileres, precio de la luz y gasolineras, validación de NIF, IBAN y IVA europeo,
tipos del BCE, festivos y seguridad de dominios. **Sin clave**, gratis hasta 20 consultas al día; sin límite pagando por consulta con x402.
Conecta tu cliente MCP a `https://dato402.com/mcp`.

## License

MIT
