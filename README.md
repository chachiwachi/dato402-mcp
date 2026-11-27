# dato402-mcp — Datos oficiales de España y Europa para agentes de IA

[![MCP](https://img.shields.io/badge/MCP-server-blue)](https://modelcontextprotocol.io) [![Licencia: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

*[English version below](#english)*

Servidor MCP que da a Claude, Cursor, ChatGPT y cualquier cliente MCP acceso a **datos abiertos oficiales de España y de la Unión Europea**:
el **BOE**, el Registro Mercantil (**BORME**), las **licitaciones públicas** de España (PLACSP) y de toda la UE (TED),
las **subvenciones** españolas (BDNS) y las **ayudas europeas** (Funding & Tenders), el **Catastro**, el **IPC y la actualización de alquileres**,
el **precio de la luz y de los carburantes**, la validación de **NIF, IBAN e IVA europeo**, los **tipos de cambio del BCE**, festivos y días laborables,
comprobaciones de seguridad de dominios, el **Euríbor y una calculadora de hipotecas**, el **calendario fiscal de la AEAT**, el **SMI, el IPREM y el interés legal**, un **geocodificador** oficial, la **población de cada municipio**, el **tiempo de AEMET** y los **terremotos** del IGN.

Además, los **boletines oficiales autonómicos** (BOCM, BOJA, DOGC, BOPV, DOG y DOE) y los **catastros forales** de Álava, Bizkaia, Gipuzkoa y Navarra;
**Portugal** (Diário da República, NIF, tiempo del IPMA, festivos y licitaciones), **Francia** (Journal Officiel, empresas, BODACC, licitaciones del BOAMP, catastro, direcciones, municipios y festivos),
**Italia** (Gazzetta Ufficiale, codice fiscale, partita IVA, festivos y licitaciones) y **Alemania** (Bundesgesetzblatt, tiempo del DWD, festivos y licitaciones),
**los 27 países de la UE** (boletín oficial nacional de 26 países, registros mercantiles de 11 países y búsqueda mundial por LEI, tiempo, terremotos, precio de la luz en 19 países, IPC, vivienda, economía e IVA),
**utilidades** (importe en letras, códigos de barras e ISBN, sol y luna, distancias, validar email, unidades, datos de países y estadísticas de texto)
y **herramientas para desarrolladores**: paquetes de npm/PyPI/crates, vulnerabilidades (CVE), fin de soporte de software, repositorios de GitHub, cron, subredes IP, hash, UUID y zonas horarias.

- **85 herramientas de solo lectura**, con respuesta en JSON y enlace a la fuente oficial.
- **Sin clave ni cuenta.**
- 🆓 **Gratis (75)**: validación, calendario, divisas, dominios, viajes, luz, IPC, Euríbor e hipoteca, calendario fiscal, indicadores oficiales, geocodificador, municipios, el tiempo, terremotos, boletines autonómicos, catastros forales, todo lo de Portugal, Francia, Italia, Alemania y los 27 países de la UE, las utilidades y las herramientas para desarrolladores (hasta 500 consultas al día).
- ⭐ **Datos premium (10)** (BORME, BOE, licitaciones, ayudas, Catastro, auditoría web): gratis hasta 100 consultas al día; sin límite pagando cada consulta con [x402](https://x402.org) (USDC en Base). Más información en [dato402.com](https://dato402.com) y en la [especificación OpenAPI](https://dato402.com/openapi.json).

## Cómo conectarlo

### En remoto (recomendado, no hay que instalar nada)

URL del servidor: `https://dato402.com/mcp` (Streamable HTTP)

- **Claude (web o escritorio):** Ajustes → Conectores → Añadir conector personalizado → `https://dato402.com/mcp`
- **Claude Code:** `claude mcp add --transport http dato402 https://dato402.com/mcp`
- **Cursor / VS Code / Windsurf** (`mcp.json`):
  ```json
  { "mcpServers": { "dato402": { "url": "https://dato402.com/mcp" } } }
  ```

### En local (stdio)

Este repositorio es un puente stdio sin dependencias hacia el servidor remoto, para clientes que solo admiten stdio. Necesita Node.js 18 o superior.

```json
{
  "mcpServers": {
    "dato402": { "command": "npx", "args": ["-y", "github:chachiwachi/dato402-mcp"] }
  }
}
```

También puedes clonarlo y ejecutar `node index.js`, o con Docker: `docker build -t dato402-mcp . && docker run -i --rm dato402-mcp`.

Variable de entorno opcional: `DATO402_MCP_URL` (por defecto `https://dato402.com/mcp`).

## Herramientas

| Herramienta | Acceso | Descripción |
|---|---|---|
| `spain_validate_tax_id` | 🆓 Gratis | Valida un DNI, NIE, NIF especial o CIF español con el algoritmo oficial de dígito de control. Devuelve el tipo de documento, la forma jurídica (CIF) y si es válido. |
| `spain_postal_code` | 🆓 Gratis | Provincia, comunidad autónoma (con su código ISO) y si es la capital de provincia, a partir de un código postal español de 5 cifras. |
| `eu_vat_check` | 🆓 Gratis | Comprueba en VIES (Comisión Europea) si un NIF-IVA intracomunitario está activo para operaciones entre países de la UE. Devuelve nombre y dirección cuando el país los publica. |
| `iban_validate` | 🆓 Gratis | Valida un IBAN de cualquier país (ISO 13616, dígitos de control mod-97) y devuelve país, BBAN y, para España, código de entidad y oficina. |
| `ecb_currency_convert` | 🆓 Gratis | Convierte importes entre el euro y unas 30 monedas con los tipos de referencia oficiales del Banco Central Europeo del último día hábil. |
| `ssl_certificate_check` | 🆓 Gratis | Comprueba el certificado TLS de un dominio en el puerto 443: si es válido, emisor, nombres cubiertos, fechas, días hasta caducar, versión de TLS y cifrado. |
| `email_security_check` | 🆓 Gratis | Revisa la protección contra suplantación del correo de un dominio: SPF, DMARC, DKIM (selectores habituales), MTA-STS y TLS-RPT. Nota de A a F con problemas y recomendaciones. |
| `http_security_headers` | 🆓 Gratis | Analiza las cabeceras de seguridad HTTP de la portada de un dominio (HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) con nota y consejos. |
| `dns_lookup` | 🆓 Gratis | Registros DNS públicos de un dominio en una sola llamada: A, AAAA, CNAME, MX, NS, TXT, CAA y SOA, consultados en resolvers públicos. |
| `domain_whois_rdap` | 🆓 Gratis | Datos de registro de un dominio por RDAP (sustituto de WHOIS): registrador, fechas de alta y caducidad, estado, servidores DNS y DNSSEC. Solo extensiones con RDAP público (.com, .net, .org, .fr...); no .es ni .eu. |
| `public_holidays` | 🆓 Gratis | Festivos oficiales de un país para un año, con ámbito nacional o regional; filtrable por comunidad autónoma o región (código ISO 3166-2, p. ej. ES-MD). |
| `business_days_between` | 🆓 Gratis | Cuenta los días laborables entre dos fechas (ambas incluidas) descontando fines de semana y festivos nacionales y, si se indica, autonómicos. Útil para plazos y entregas. |
| `spain_fuel_prices_nearby` | 🆓 Gratis | Gasolineras más baratas de España cerca de unas coordenadas, en un municipio o código postal, por tipo de combustible (gasolina 95/98, diésel, GLP, GNC, AdBlue...). Precios oficiales del Ministerio, actualizados cada media hora. |
| `airport_search` | 🆓 Gratis | Busca aeropuertos de todo el mundo por código IATA/ICAO, ciudad o nombre, o los más cercanos a unas coordenadas. Devuelve códigos, tipo, país, coordenadas, altitud y si tiene vuelos regulares. |
| `spain_cpi_rent_update` | 🆓 Gratis | IPC e IRAV oficiales del INE y actualización de alquileres: variación anual del mes, renta actualizada con IPC o IRAV (contratos de vivienda desde mayo de 2023) y variación del IPC entre dos meses cualesquiera desde 1961. |
| `spain_electricity_price` | 🆓 Gratis | Precio de la luz PVPC hora a hora de hoy o mañana (desde las 20:15) en España: media, mínimo, máximo, horas más baratas y caras y el mejor bloque de N horas seguidas para poner electrodomésticos o cargar el coche. Península, Canarias, Baleares, Ceuta y Melilla. |
| `spain_euribor` | 🆓 Gratis | Euríbor oficial (medias mensuales del BCE) a 1, 3, 6 y 12 meses: último valor, variación en 12 meses e histórico. El Euríbor a 12 meses es la referencia de las hipotecas variables. |
| `spain_mortgage_calculator` | 🆓 Gratis | Calculadora de hipoteca: cuota mensual, total pagado, intereses y cuadro de amortización anual, a tipo fijo o variable (Euríbor actual + diferencial). |
| `spain_tax_calendar_aeat` | 🆓 Gratis | Calendario fiscal de la Agencia Tributaria: plazos de presentación de impuestos (IVA, IRPF, Sociedades, retenciones, declaraciones informativas, impuestos especiales) entre dos fechas, filtrable por modelo (303, 130, 111...) e impuesto. |
| `spain_official_indicators` | 🆓 Gratis | Indicadores oficiales de España para nóminas, contratos y reclamaciones: salario mínimo (SMI), IPREM, interés legal del dinero, interés de demora tributario y de operaciones comerciales, con la norma del BOE que los fija. |
| `spain_geocode_address` | 🆓 Gratis | Geocodificador oficial de España (CartoCiudad, IGN): convierte una dirección en coordenadas, código postal, municipio y referencia catastral, o unas coordenadas en la dirección más cercana. |
| `spain_municipality_population` | 🆓 Gratis | Datos de un municipio español: población oficial del padrón del INE (total, hombres y mujeres), provincia, código INE y puesto por población dentro de su provincia. Búsqueda por nombre, código INE o coordenadas. |
| `spain_weather_forecast` | 🆓 Gratis | Previsión del tiempo oficial de AEMET para cualquier municipio de España (hasta 7 días): estado del cielo, temperaturas máxima y mínima, probabilidad de lluvia, viento, rachas e índice UV. |
| `spain_earthquakes` | 🆓 Gratis | Terremotos de los últimos 10 días en España y alrededores según la Red Sísmica del IGN: fecha y hora, magnitud, lugar y coordenadas, filtrables por magnitud y por distancia a un punto. |
| `spain_regional_gazettes` | 🆓 Gratis | Boletines oficiales autonómicos: últimas disposiciones del BOCM (Madrid), BOJA (Andalucía), DOGC (Cataluña), BOPV (País Vasco), DOG (Galicia) y DOE (Extremadura), con búsqueda por palabras y enlace oficial. |
| `spain_basque_navarre_cadastre` | 🆓 Gratis | Catastros forales de Álava, Bizkaia, Gipuzkoa y Navarra (no están en el Catastro estatal): parcela catastral en unas coordenadas, con referencia, superficie y parcelas cercanas. Sin datos de propietarios. |
| `portugal_diario_republica` | 🆓 Gratis | Diário da República de Portugal del día (Série I: leyes, decretos y resoluciones; Série II: actos administrativos y anuncios), con búsqueda por palabras y enlace oficial. |
| `portugal_validate_nif` | 🆓 Gratis | Valida un NIF portugués (número de contribuinte) con el dígito de control oficial y dice de qué tipo es: persona física, empresa, administración pública, no residente, herencia... |
| `portugal_weather_ipma` | 🆓 Gratis | Previsión del tiempo oficial del IPMA para las capitales de distrito de Portugal, Madeira y Azores (hasta 5 días): cielo, temperaturas, probabilidad de lluvia y viento. |
| `portugal_public_holidays` | 🆓 Gratis | Festivos oficiales de Portugal para un año, nacionales y regionales (Madeira, Azores), filtrables por región ISO 3166-2. |
| `portugal_public_tenders` | 🆓 Gratis | Licitaciones públicas abiertas en Portugal publicadas en el Diario Oficial de la UE (TED), por palabras, código CPV y fecha, ordenadas por fin de plazo. |
| `france_journal_officiel` | 🆓 Gratis | Journal Officiel de Francia (JORF) de los últimos días: leyes, decretos, órdenes, nombramientos y avisos, con búsqueda por palabras y naturaleza y enlace a Légifrance. |
| `france_company_search` | 🆓 Gratis | Empresas de Francia (registro Sirene y RNE): busca por nombre o SIREN/SIRET y devuelve estado, actividad (NAF), categoría, sede, número de establecimientos, tramo de empleados y directivos. |
| `france_bodacc_announcements` | 🆓 Gratis | BODACC de Francia (equivalente al BORME): anuncios de creaciones, modificaciones, bajas, ventas de negocios, procedimientos concursales y depósito de cuentas, por empresa, SIREN, departamento y tipo. |
| `france_public_tenders_boamp` | 🆓 Gratis | Licitaciones públicas de Francia del BOAMP (boletín oficial de contratos públicos): objeto, comprador, departamento, tipo y fin de plazo, por palabras, departamento y tipo de contrato. |
| `france_cadastre_parcel` | 🆓 Gratis | Catastro de Francia (IGN): parcela catastral en unas coordenadas o por municipio, sección y número, con superficie e identificador. Sin datos de propietarios. |
| `france_geocode_address` | 🆓 Gratis | Geocodificador oficial de Francia (Base Adresse Nationale): dirección a coordenadas, código postal y código INSEE, o coordenadas a la dirección más cercana. |
| `france_municipality` | 🆓 Gratis | Municipios de Francia: población legal del INSEE, superficie, códigos postales, departamento, región y coordenadas, por nombre, código postal o código INSEE. |
| `france_public_holidays` | 🆓 Gratis | Festivos oficiales de Francia para un año, nacionales y regionales (Alsacia-Mosela, territorios de ultramar), filtrables por región ISO 3166-2. |
| `italy_gazzetta_ufficiale` | 🆓 Gratis | Gazzetta Ufficiale de Italia (Serie Generale) del último número: leyes, decretos y resoluciones de ministerios y organismos, con resumen, búsqueda por palabras y enlace oficial. |
| `italy_validate_codice_fiscale` | 🆓 Gratis | Valida un codice fiscale italiano (letra de control y omocodia) y extrae sexo, fecha de nacimiento y código del municipio o país de nacimiento. También acepta el código numérico de 11 cifras de empresas. |
| `italy_validate_partita_iva` | 🆓 Gratis | Valida una partita IVA italiana (11 cifras) con el dígito de control oficial y el código de la oficina provincial. |
| `italy_public_holidays` | 🆓 Gratis | Festivos oficiales de Italia para un año (nacionales y, cuando existen, regionales), filtrables por región ISO 3166-2. |
| `italy_public_tenders` | 🆓 Gratis | Licitaciones públicas abiertas en Italia publicadas en el Diario Oficial de la UE (TED), por palabras, código CPV y fecha, ordenadas por fin de plazo. |
| `germany_bundesgesetzblatt` | 🆓 Gratis | Bundesgesetzblatt de Alemania (boletín de leyes federales): leyes y reglamentos de la Parte I o tratados de la Parte II, con tipo, órgano, materia, referencia oficial y búsqueda por palabras. |
| `germany_weather_dwd` | 🆓 Gratis | Previsión del tiempo del servicio meteorológico alemán (DWD) para cualquier ciudad o punto de Alemania (hasta 10 días): cielo, temperaturas, precipitación, rachas y probabilidad de lluvia. |
| `germany_public_holidays` | 🆓 Gratis | Festivos oficiales de Alemania para un año, nacionales y de cada estado federado (Bundesland), filtrables por región ISO 3166-2, p. ej. DE-BY (Baviera). |
| `germany_public_tenders` | 🆓 Gratis | Licitaciones públicas abiertas en Alemania publicadas en el Diario Oficial de la UE (TED), por palabras, código CPV y fecha, ordenadas por fin de plazo. |
| `package_info` | 🆓 Gratis | Información de un paquete de npm, PyPI, crates.io (Rust), Go, Maven o NuGet: última versión y fecha, licencias, vulnerabilidades conocidas, repositorio, últimas versiones y descargas semanales (npm). |
| `package_vulnerabilities_osv` | 🆓 Gratis | Vulnerabilidades conocidas (CVE, GHSA) de un paquete o de una versión concreta en npm, PyPI, crates.io, Go, Maven, NuGet, RubyGems o Packagist: gravedad, CVSS, versión que lo corrige y enlace. |
| `software_end_of_life` | 🆓 Gratis | Fechas de fin de soporte y fin de vida de lenguajes, sistemas operativos, bases de datos y frameworks (Node.js, Python, Ubuntu, PostgreSQL, PHP, Django, React...): estado de cada versión, LTS y última versión. |
| `github_repo_info` | 🆓 Gratis | Datos públicos de un repositorio de GitHub: estrellas, forks, issues abiertas, lenguaje, licencia, temas, último push, si está archivado y última release. |
| `cron_next_runs` | 🆓 Gratis | Explica y calcula las próximas ejecuciones de una expresión cron (5 campos, nombres de mes y día, @daily...) en cualquier zona horaria, con hora local y UTC. |
| `ip_subnet_calculator` | 🆓 Gratis | Calculadora de subredes IPv4 e IPv6: red, broadcast, máscara, wildcard, rango de hosts, número de direcciones, tipo (privada, pública, CGNAT...) y si una IP pertenece a la subred. |
| `hash_encode_text` | 🆓 Gratis | Hash y codificación de texto: MD5, SHA-1, SHA-256, SHA-512 y SHA3-256, Base64, Base64URL, hexadecimal y codificación URL; también decodifica Base64. |
| `uuid_generate` | 🆓 Gratis | Genera identificadores únicos: UUID v4 (aleatorio), UUID v7 y ULID (ordenables por fecha, ideales como clave primaria), hasta 100 por llamada. |
| `timezone_convert` | 🆓 Gratis | Convierte una fecha y hora entre zonas horarias (base IANA, con horario de verano): hora local, desfase UTC y abreviatura en cada zona; sin fecha, la hora actual. |
| `eu_national_official_gazette` | 🆓 Gratis | Últimas publicaciones del boletín oficial nacional de 21 países de la UE: AT, BE, BG, CZ, DK, EE, FI, GR, HR, HU, IE, LT, LU, LV, MT, NL, PL, RO, SE, SI y SK. Título, tipo, referencia, fecha y enlace oficial; filtro por palabras. |
| `eu_company_registry_search` | 🆓 Gratis | Empresas en registros mercantiles oficiales de la UE: Bélgica, Bulgaria, Chequia, Eslovaquia, Estonia, Finlandia, Francia, Irlanda, Letonia, Lituania y Polonia. Por nombre o número oficial: forma jurídica, estado, fecha de alta, domicilio, actividad y, según país, administradores. |
| `lei_entity_lookup` | 🆓 Gratis | Entidades jurídicas de cualquier país en el Global LEI Index (GLEIF): busca por razón social o código LEI y devuelve país, forma jurídica, estado, número en el registro mercantil nacional, domicilio legal y sede, estado del LEI y, por código, la matriz directa y la última. |
| `eu_weather_forecast` | 🆓 Gratis | Previsión del tiempo diaria hasta 10 días para cualquier ciudad o punto de los 27 países de la UE: cielo, temperaturas máxima y mínima, precipitación, viento máximo y dirección, y condiciones actuales. Datos del Instituto Meteorológico de Noruega (MET Norway). |
| `eu_earthquakes` | 🆓 Gratis | Terremotos recientes en un país de la UE (islas incluidas) o en un radio alrededor de una ciudad o punto, según el EMSC: fecha, magnitud, profundidad, región Flinn-Engdahl, distancia y enlace. Filtra por magnitud mínima y días. |
| `eu_electricity_price` | 🆓 Gratis | Precio mayorista de la electricidad (mercado diario) por hora en 19 países de la UE: media, mínimo, máximo y horas más baratas y caras en €/MWh y c€/kWh, hoy, mañana o fecha pasada. Zonas DE-LU, FR, NL, BE, AT, PL, CZ, HU, SI, IT-North, DK1/2, SE3/4, bálticos, FI, ES y PT. |
| `eu_inflation_hicp` | 🆓 Gratis | Inflación armonizada (IPCA/HICP de Eurostat) de un país de la UE: tasa anual general, alimentos, energía, vivienda y suministros, alquiler y servicios del último mes, con la zona euro y la UE para comparar y la serie de los últimos meses. |
| `eu_house_prices_rents` | 🆓 Gratis | Precios de la vivienda en un país de la UE (índice HPI de Eurostat): variación anual y trimestral total, vivienda nueva y existente, con la media UE y la zona euro, más la evolución del alquiler (IPCA, alquiler efectivo) del último año. |
| `eu_economy_indicators` | 🆓 Gratis | Panel económico de un país de la UE con Eurostat: PIB (variación anual y trimestral, total y per cápita), paro total y juvenil, deuda y déficit públicos (% PIB), inflación, salario mínimo y población. Cada dato con su periodo y la media de la UE. |
| `eu_vat_rates` | 🆓 Gratis | Tipos de IVA vigentes en un país de la UE según la base oficial TEDB de la Comisión Europea: tipo general, reducidos, superreducido y parking, con las categorías de bienes y servicios de cada tipo y los tipos regionales (Canarias, Azores, Madeira, Córcega...). |
| `amount_in_words` | 🆓 Gratis | Importe en letras para facturas, cheques y contratos según las reglas de la RAE (veintiún, cien/ciento, un millón de euros), en euros, dólares o sin moneda, hasta billones. También en inglés. Interpreta 1.234,50 y 1,234.50. |
| `barcode_isbn_validate` | 🆓 Gratis | Valida códigos de barras e identificadores: EAN-8, EAN-13/GTIN-13, UPC-A, GTIN-14, ISBN-10, ISBN-13 (convierte ISBN-10↔13) e ISSN. Indica el dígito de control correcto, el prefijo GS1 (país u organización que lo asignó) y el área de idioma del ISBN. |
| `sunrise_sunset` | 🆓 Gratis | Salida y puesta de sol, mediodía solar, crepúsculos civil, náutico y astronómico, duración del día y fase de la luna (iluminación y próximas fases) en cualquier lugar y fecha, en hora local y UTC. Cálculo astronómico NOAA; detecta noche polar y sol de medianoche. |
| `distance_between_places` | 🆓 Gratis | Distancia en línea recta entre dos lugares o coordenadas (km, millas y millas náuticas; elipsoide WGS84 y haversine), rumbo inicial y final, punto medio y tiempo de vuelo orientativo. Acepta nombres de lugar (geocodifica con OpenStreetMap) o lat/lon. |
| `email_validate` | 🆓 Gratis | Valida una dirección de correo sin enviar nada: sintaxis (RFC), dominio con MX o A (detecta MX nulo y dominios inexistentes), correo desechable o temporal, proveedor gratuito, dirección de rol (info@, admin@...) y erratas típicas (gmial.com → gmail.com). |
| `unit_convert` | 🆓 Gratis | Convierte unidades con factores exactos: longitud, masa, volumen (EE. UU. e imperial), área, temperatura, velocidad, presión, energía, potencia (CV, hp), datos (kB frente a KiB, bit/byte), tiempo, ángulo y consumo (l/100 km ↔ mpg). Sin 'a', da todas las equivalencias. |
| `country_info` | 🆓 Gratis | Ficha de un país por código ISO2/ISO3 o nombre en español o inglés: nombre oficial, capital, monedas, idiomas, prefijo telefónico, dominio, zonas horarias, UE/euro/Schengen/OTAN, población, superficie y PIB (Banco Mundial) y países fronterizos. |
| `text_statistics` | 🆓 Gratis | Estadísticas exactas de un texto (los LLM cuentan mal porque trabajan con tokens): caracteres, palabras, frases, párrafos, tiempo de lectura, tokens aproximados, idioma (es, en, pt, fr, it, de, ca), legibilidad (Fernández Huerta o Flesch) y palabras más frecuentes. |
| `spain_company_history` | ⭐ Premium | Historial de actos inscritos de una empresa española en el BORME (constitución, cargos, capital, domicilio, disolución...), del más reciente al más antiguo, con enlace al PDF oficial. |
| `spain_new_companies` | ⭐ Premium | Empresas españolas recién constituidas según el BORME, filtrables por provincia, fechas y palabras del objeto social (p. ej. software, restaurante). Incluye capital, domicilio y objeto social. Hasta 200 resultados. |
| `spain_company_filings_by_date` | ⭐ Premium | Actos inscritos publicados en el BORME en una fecha, filtrables por provincia y tipo de acto (p. ej. Disolución, Nombramientos, Situación concursal). Hasta 500 resultados. |
| `website_security_audit` | ⭐ Premium | Auditoría exprés de un dominio: HTTPS, cabeceras de seguridad, protección del correo (SPF, DMARC, DKIM) y DNS. Nota de A a F, puntos por apartado y recomendaciones en español. |
| `spain_cadastre_property` | ⭐ Premium | Datos catastrales de un inmueble o parcela en España por referencia catastral, coordenadas o dirección: uso, superficie construida, año de construcción, coeficiente de participación, superficie de la parcela, construcciones y enlace al mapa. Sin datos de titulares. |
| `spain_public_grants` | ⭐ Premium | Subvenciones y ayudas públicas de España (BDNS) por palabras, nivel (estatal, autonómico, local) y comunidad, con plazo de solicitud (abierta, próxima o cerrada), presupuesto, beneficiarios, sectores, regiones, bases reguladoras y enlace a la ficha oficial. |
| `spain_public_tenders` | ⭐ Premium | Licitaciones públicas de España (Plataforma de Contratación del Sector Público) por palabras, provincia o código NUTS, CPV, tipo de contrato e importe. Por defecto solo las que están en plazo, ordenadas por fecha límite, con órgano, importe, CPV, lugar y enlace oficial. |
| `spain_official_gazette_boe` | ⭐ Premium | Busca en el BOE (Boletín Oficial del Estado) de los últimos 4 meses por palabras, sección (disposiciones generales, nombramientos, oposiciones y concursos, otras disposiciones, contratación, anuncios oficiales, Tribunal Constitucional), departamento y fechas. Título, sección, órgano y enlaces HTML y PDF oficiales. |
| `eu_funding_calls` | ⭐ Premium | Convocatorias de ayudas de la Unión Europea abiertas o próximas (Horizonte Europa, Europa Digital, Erasmus+, EU4Health, Europa Creativa, Fondo Europeo de Defensa...) por palabras, programa y estado, ordenadas por fecha límite. Presupuesto, número de ayudas, importe por proyecto y enlace al portal Funding & Tenders. |
| `eu_public_tenders_ted` | ⭐ Premium | Licitaciones públicas de toda la UE (TED, Diario Oficial de la UE) en plazo, por palabras, país del comprador, código CPV y fecha de publicación, ordenadas por fecha límite. Título original y en inglés, comprador, ciudad, importe estimado, CPV y enlace oficial. |

## Ejemplos de preguntas

- «Busca licitaciones de servicios de software en Madrid que terminen este mes.»
- «¿Qué convocatorias de Horizonte Europa sobre hidrógeno están abiertas y cuánto dan por proyecto?»
- «Enséñame el historial en el BORME de la empresa X: constitución, administradores, cambios de capital.»
- «¿Cuáles son hoy las horas más baratas de la luz para cargar el coche eléctrico?»
- «Actualiza un alquiler de 800 € con el índice IRAV.»
- «¿Es válido el NIF-IVA europeo ESA28015865?»
- «¿Qué ha publicado hoy el BOJA sobre oposiciones?»
- «Busca la empresa francesa Airbus y sus últimos anuncios en el BODACC.»
- «¿Tiene vulnerabilidades conocidas lodash 4.17.15?»
- «¿Cuándo deja de tener soporte Node.js 20?»

## Fuentes de datos

Todos los datos proceden de fuentes oficiales de datos abiertos y se devuelven con enlace al original:
Agencia Estatal BOE (BOE y BORME), Ministerio de Hacienda (Plataforma de Contratación del Sector Público), IGAE (BDNS),
Dirección General del Catastro, INE, Red Eléctrica (REE), Ministerio para la Transición Ecológica (carburantes),
Comisión Europea (VIES, Funding & Tenders), Oficina de Publicaciones de la UE (TED), Banco Central Europeo, Agencia Tributaria, CartoCiudad e Instituto Geográfico Nacional, AEMET, Nager.Date y OurAirports;
boletines autonómicos (BOCM, BOJA, DOGC, BOPV, DOG, DOE), Diputaciones Forales de Álava, Bizkaia y Gipuzkoa y Gobierno de Navarra (INSPIRE);
INCM e IPMA (Portugal); DILA (JORF, BODACC, BOAMP), INSEE, IGN, Base Adresse Nationale y API Géo (Francia); Istituto Poligrafico e Zecca dello Stato (Italia);
Ministerio Federal de Justicia y Deutscher Wetterdienst vía Bright Sky (Alemania); deps.dev, OSV.dev, endoflife.date y GitHub;
boletines oficiales nacionales de 21 países más de la UE, registros mercantiles (PRH, ARES, KRS, e-Äriregister, UR, CRO, Registrų centras, RPO, BCE/KBO, Registro Mercantil de Bulgaria) y GLEIF,
Eurostat, MET Norway, EMSC, Energy-Charts (Fraunhofer ISE), Energi Data Service, Elering, OMIE, TEDB de la Comisión Europea, Banco Mundial y © OpenStreetMap contributors (Nominatim, ODbL).
La reutilización sigue las condiciones de cada fuente (Ley 37/2007 y Decisión 2011/833/UE de la Comisión).
No se hacen búsquedas de personas: el BORME solo se consulta por empresa y se excluyen las secciones del BOE con particulares (edictos judiciales y anuncios particulares).

## Licencia

MIT

---

<a id="english"></a>

# English

MCP server that gives Claude, Cursor, ChatGPT and any MCP client access to **official Spanish and European open data**:
the **BOE** official gazette, the **BORME** company registry, **public tenders** in Spain (PLACSP) and across the EU (TED),
**grants** in Spain (BDNS) and from the EU (Funding & Tenders), **Catastro**, **CPI / rent updates**, **electricity and fuel prices**,
**Spanish tax ID / IBAN / EU VAT** validation, **ECB exchange rates**, holidays, domain security checks, **Euribor and a mortgage calculator**, the **AEAT tax calendar**, **minimum wage, IPREM and legal interest**, an official **geocoder**, **municipality population**, **AEMET weather** and **IGN earthquakes**.

Plus Spanish **regional gazettes** (BOCM, BOJA, DOGC, BOPV, DOG, DOE) and the **Basque Country and Navarre cadastres**; **Portugal** (Diário da República, NIF, IPMA weather, holidays, tenders),
**France** (Journal Officiel, company search, BODACC, BOAMP tenders, cadastre, geocoding, municipalities, holidays), **Italy** (Gazzetta Ufficiale, codice fiscale, partita IVA, holidays, tenders)
and **Germany** (Bundesgesetzblatt, DWD weather, holidays, tenders); **all 27 EU countries** (national official gazettes for 26 countries, company registers for 11 countries plus worldwide LEI lookup, weather, earthquakes, electricity prices in 19 countries, inflation, housing, economy and VAT rates),
**utilities** (amount in words, barcodes and ISBN, sun and moon times, distances, email validation, unit conversion, country info and text statistics) and **developer tools**: npm/PyPI/crates package info, CVE vulnerabilities, software end-of-life, GitHub repos, cron, IP subnets, hashing, UUIDs and time zones.

- **85 read-only tools**, JSON output with links to the official source.
- **No API key, no account.**
- 🆓 **Free (75):** validation, calendar, currency, domain, travel, electricity, CPI, Euribor/mortgage, tax calendar, official indicators, geocoding, municipality, weather, earthquakes, regional gazettes, foral cadastres, all Portugal, France, Italy, Germany and EU-27 tools, utilities and developer tools (up to 500 calls per day).
- ⭐ **Premium data (10)** (company registry, BOE, tenders, grants, Catastro, website audit): 100 free calls per day; unlimited with pay-per-call [x402](https://x402.org) (USDC on Base). See [dato402.com](https://dato402.com) and the [OpenAPI spec](https://dato402.com/openapi.json).

## Connect

- **Remote (recommended):** `https://dato402.com/mcp` (Streamable HTTP)
  - **Claude:** Settings → Connectors → Add custom connector
  - **Claude Code:** `claude mcp add --transport http dato402 https://dato402.com/mcp`
  - **Cursor / VS Code / Windsurf:** `{ "mcpServers": { "dato402": { "url": "https://dato402.com/mcp" } } }`
- **Local (stdio):** zero-dependency bridge in this repo (Node.js 18+): `npx -y github:chachiwachi/dato402-mcp`, `node index.js` or Docker. Optional env var `DATO402_MCP_URL`.

## Tools

| Tool | Access | Description |
|---|---|---|
| `spain_validate_tax_id` | 🆓 Free | Validate a Spanish tax ID (DNI, NIE, NIF or CIF) with the official check-digit algorithm. Returns document type, company legal form and validity. |
| `spain_postal_code` | 🆓 Free | Spanish postal code lookup: province, autonomous community (with ISO 3166-2 code) and whether it is the provincial capital. |
| `eu_vat_check` | 🆓 Free | EU VAT number validation against VIES (European Commission): checks if an intra-community VAT ID is active, with company name and address when the country publishes them. |
| `iban_validate` | 🆓 Free | IBAN validation for any country (ISO 13616 mod-97 check digits). Returns country, BBAN and, for Spain, bank and branch codes. |
| `ecb_currency_convert` | 🆓 Free | Currency conversion with official European Central Bank (ECB) euro reference exchange rates for about 30 currencies. |
| `ssl_certificate_check` | 🆓 Free | SSL/TLS certificate check for a domain: validity, issuer, covered names, expiry date and days left, TLS version and cipher. |
| `email_security_check` | 🆓 Free | Email security check for a domain: SPF, DMARC, DKIM, MTA-STS and TLS-RPT records with an A-F grade, problems found and fixes. |
| `http_security_headers` | 🆓 Free | HTTP security headers check for a website: HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy, with grade and advice. |
| `dns_lookup` | 🆓 Free | DNS lookup for a domain in one call: A, AAAA, CNAME, MX, NS, TXT, CAA and SOA records from public resolvers. |
| `domain_whois_rdap` | 🆓 Free | Domain registration lookup via RDAP (modern WHOIS): registrar, creation and expiry dates, status, nameservers and DNSSEC. gTLDs such as .com, .net, .org. |
| `public_holidays` | 🆓 Free | Public holidays for any country and year, national and regional, filterable by region ISO code (e.g. ES-MD for Madrid). |
| `business_days_between` | 🆓 Free | Business days calculator between two dates, excluding weekends and national and regional public holidays. For deadlines and delivery dates. |
| `spain_fuel_prices_nearby` | 🆓 Free | Cheapest fuel stations in Spain near coordinates, in a town or postal code, by fuel type (petrol 95/98, diesel, LPG, CNG, AdBlue). Official government prices updated every 30 minutes. Road trip planning. |
| `airport_search` | 🆓 Free | Airport search worldwide by IATA/ICAO code, city or name, or nearest airports to coordinates. Returns codes, type, country, coordinates, elevation and scheduled service. |
| `spain_cpi_rent_update` | 🆓 Free | Spain official inflation (CPI, INE) and rent update calculator: annual CPI or IRAV rental index for a month, updated rent amount, and CPI change between any two months since 1961. |
| `spain_electricity_price` | 🆓 Free | Spain hourly electricity price (PVPC regulated tariff) for today or tomorrow: average, min, max, cheapest and most expensive hours and best block of N consecutive hours for appliances or EV charging. |
| `spain_euribor` | 🆓 Free | Official Euribor rates (ECB monthly averages) for 1, 3, 6 and 12 months: latest value, 12-month change and history. 12-month Euribor is the benchmark for Spanish variable-rate mortgages. |
| `spain_mortgage_calculator` | 🆓 Free | Mortgage calculator for Spain: monthly payment, total paid, total interest and yearly amortization schedule, fixed rate or variable (current Euribor plus spread). |
| `spain_tax_calendar_aeat` | 🆓 Free | Spanish Tax Agency (AEAT) tax calendar: filing deadlines for VAT, income tax, corporate tax, withholdings and informative returns between two dates, filterable by form number (303, 130, 111...) and tax. |
| `spain_official_indicators` | 🆓 Free | Official Spanish reference figures for payroll, contracts and claims: minimum wage (SMI), IPREM, legal interest rate, tax late-payment interest and commercial late-payment interest, with the legal source. |
| `spain_geocode_address` | 🆓 Free | Official Spanish geocoder (CartoCiudad, IGN): address to coordinates, postal code, municipality and cadastral reference, or reverse geocoding from coordinates to the nearest address. |
| `spain_municipality_population` | 🆓 Free | Spanish municipality data: official INE population register (total, men, women), province, INE code and population rank within its province. Search by name, INE code or coordinates. |
| `spain_weather_forecast` | 🆓 Free | Official AEMET weather forecast for any Spanish municipality (up to 7 days): sky, max and min temperature, chance of rain, wind, gusts and UV index. |
| `spain_earthquakes` | 🆓 Free | Earthquakes in Spain and nearby from the last 10 days (IGN national seismic network): time, magnitude, place and coordinates, filterable by magnitude and distance to a point. |
| `spain_regional_gazettes` | 🆓 Free | Spanish regional official gazettes: latest provisions from BOCM (Madrid), BOJA (Andalusia), DOGC (Catalonia), BOPV (Basque Country), DOG (Galicia) and DOE (Extremadura), keyword search and official links. |
| `spain_basque_navarre_cadastre` | 🆓 Free | Basque Country and Navarre land registries (Alava, Bizkaia, Gipuzkoa, Navarra have their own cadastre, not in Spain's national Catastro): cadastral parcel at coordinates with reference, area and nearby parcels. No owner data. |
| `portugal_diario_republica` | 🆓 Free | Portugal official gazette (Diario da Republica) of the day: Series I laws, decrees and resolutions, or Series II administrative acts and notices, keyword search and official links. |
| `portugal_validate_nif` | 🆓 Free | Validate a Portuguese tax ID (NIF, numero de contribuinte) with the official check digit and get its type: individual, company, public body, non-resident, estate. |
| `portugal_weather_ipma` | 🆓 Free | Official IPMA weather forecast for Portuguese district capitals, Madeira and the Azores (up to 5 days): sky, temperatures, chance of rain and wind. |
| `portugal_public_holidays` | 🆓 Free | Portugal public holidays for any year, national and regional (Madeira, Azores), filterable by ISO 3166-2 region. |
| `portugal_public_tenders` | 🆓 Free | Open public procurement tenders in Portugal from the EU Official Journal (TED) by keywords, CPV code and date, sorted by deadline. |
| `france_journal_officiel` | 🆓 Free | France Official Journal (JORF) from recent days: laws, decrees, orders, appointments and notices, searchable by keywords and type, with Legifrance links. |
| `france_company_search` | 🆓 Free | French company lookup (Sirene and RNE registers) by name or SIREN/SIRET: status, NAF activity, size category, head office, establishments, headcount band and officers. |
| `france_bodacc_announcements` | 🆓 Free | France BODACC commercial announcements: company creations, changes, deregistrations, business sales, insolvency proceedings and annual accounts filings, by company, SIREN, department and type. |
| `france_public_tenders_boamp` | 🆓 Free | France public procurement tenders from BOAMP (official public contracts bulletin): subject, buyer, department, type and deadline, by keywords, department and contract type. |
| `france_cadastre_parcel` | 🆓 Free | France land registry (IGN cadastre): cadastral parcel at coordinates or by municipality, section and number, with area and parcel ID. No owner data. |
| `france_geocode_address` | 🆓 Free | Official French geocoder (Base Adresse Nationale): address to coordinates, postcode and INSEE code, or reverse geocoding from coordinates. |
| `france_municipality` | 🆓 Free | French municipality data: INSEE legal population, area, postcodes, department, region and coordinates, by name, postcode or INSEE code. |
| `france_public_holidays` | 🆓 Free | France public holidays for any year, national and regional (Alsace-Moselle, overseas territories), filterable by ISO 3166-2 region. |
| `italy_gazzetta_ufficiale` | 🆓 Free | Italy Official Gazette (Gazzetta Ufficiale, Serie Generale) latest issue: laws, decrees and resolutions with summary, keyword search and official links. |
| `italy_validate_codice_fiscale` | 🆓 Free | Validate an Italian codice fiscale (check letter and omocodia) and decode sex, birth date and birthplace code; also accepts 11-digit company codes. |
| `italy_validate_partita_iva` | 🆓 Free | Validate an Italian VAT number (partita IVA, 11 digits) with the official check digit and provincial office code. |
| `italy_public_holidays` | 🆓 Free | Italy public holidays for any year, national and regional where available, filterable by ISO 3166-2 region. |
| `italy_public_tenders` | 🆓 Free | Open public procurement tenders in Italy from the EU Official Journal (TED) by keywords, CPV code and date, sorted by deadline. |
| `germany_bundesgesetzblatt` | 🆓 Free | Germany Federal Law Gazette (Bundesgesetzblatt): federal laws and regulations (Part I) or treaties (Part II) with type, issuing body, subject, official citation and keyword search. |
| `germany_weather_dwd` | 🆓 Free | German Weather Service (DWD) forecast for any German city or point (up to 10 days): sky, temperatures, precipitation, gusts and chance of rain. |
| `germany_public_holidays` | 🆓 Free | Germany public holidays for any year, national and per federal state (Bundesland), filterable by ISO 3166-2 code such as DE-BY. |
| `germany_public_tenders` | 🆓 Free | Open public procurement tenders in Germany from the EU Official Journal (TED) by keywords, CPV code and date, sorted by deadline. |
| `package_info` | 🆓 Free | Package info for npm, PyPI, crates.io, Go, Maven or NuGet: latest version and date, licenses, known vulnerabilities, source repo, recent versions and weekly npm downloads. |
| `package_vulnerabilities_osv` | 🆓 Free | Known vulnerabilities (CVE, GHSA) for a package or exact version on npm, PyPI, crates.io, Go, Maven, NuGet, RubyGems or Packagist: severity, CVSS, fixed version and link (OSV.dev). |
| `software_end_of_life` | 🆓 Free | End-of-life and support dates for languages, operating systems, databases and frameworks (Node.js, Python, Ubuntu, PostgreSQL, PHP, Django...): status per version, LTS and latest release. |
| `github_repo_info` | 🆓 Free | Public GitHub repository stats: stars, forks, open issues, language, license, topics, last push, archived flag and latest release. |
| `cron_next_runs` | 🆓 Free | Cron expression parser: next run times for a 5-field cron expression (month and day names, @daily macros) in any time zone, local and UTC. |
| `ip_subnet_calculator` | 🆓 Free | IPv4 and IPv6 subnet calculator: network, broadcast, netmask, wildcard, host range, address count, address type and whether an IP is in the subnet. |
| `hash_encode_text` | 🆓 Free | Text hashing and encoding: MD5, SHA-1, SHA-256, SHA-512, SHA3-256, Base64, Base64URL, hex and URL encoding; also decodes Base64. |
| `uuid_generate` | 🆓 Free | Unique ID generator: UUID v4, time-ordered UUID v7 and ULID, up to 100 per call. |
| `timezone_convert` | 🆓 Free | Time zone converter (IANA database, daylight saving aware): local time, UTC offset and abbreviation in each zone; current time if no date given. |
| `eu_national_official_gazette` | 🆓 Free | Latest publications of the national official gazette of 21 EU countries: AT, BE, BG, CZ, DK, EE, FI, GR, HR, HU, IE, LT, LU, LV, MT, NL, PL, RO, SE, SI and SK. Title, type, reference, date and official link; keyword filter. |
| `eu_company_registry_search` | 🆓 Free | Company search in official EU business registers: Belgium, Bulgaria, Czechia, Slovakia, Estonia, Finland, France, Ireland, Latvia, Lithuania and Poland. By name or official number: legal form, status, registration date, address, activity and, where available, directors. |
| `lei_entity_lookup` | 🆓 Free | Legal entities from any country in the Global LEI Index (GLEIF): search by legal name or LEI code; returns country, legal form, status, national business register number, legal and HQ address, LEI status and, by code, direct and ultimate parent. |
| `eu_weather_forecast` | 🆓 Free | Daily weather forecast up to 10 days for any city or point in the 27 EU countries: sky, max/min temperature, precipitation, max wind and direction, plus current conditions. Data from the Norwegian Meteorological Institute (MET Norway). |
| `eu_earthquakes` | 🆓 Free | Recent earthquakes in an EU country (islands included) or within a radius of a city or point, from EMSC: time, magnitude, depth, Flinn-Engdahl region, distance and event link. Filter by minimum magnitude and days back. |
| `eu_electricity_price` | 🆓 Free | Hourly day-ahead wholesale electricity price in 19 EU countries: average, min, max, cheapest and most expensive hours in EUR/MWh and c/kWh, for today, tomorrow or a past date. Zones DE-LU, FR, NL, BE, AT, PL, CZ, HU, SI, IT-North, DK1/2, SE3/4, Baltics, FI, ES, PT. |
| `eu_inflation_hicp` | 🆓 Free | Harmonised inflation (Eurostat HICP) for an EU country: latest annual rate for all items, food, energy, housing and utilities, rents and services, compared with the euro area and the EU, plus the monthly series. |
| `eu_house_prices_rents` | 🆓 Free | House prices in an EU country (Eurostat HPI): annual and quarterly change for all, new and existing dwellings, compared with the EU and euro area, plus the yearly trend of actual rents from the HICP. |
| `eu_economy_indicators` | 🆓 Free | Economic dashboard for an EU country from Eurostat: GDP growth (year and quarter, total and per capita), unemployment and youth unemployment, public debt and deficit (% of GDP), inflation, minimum wage and population, each with its period and the EU average. |
| `eu_vat_rates` | 🆓 Free | Current VAT rates in an EU country from the European Commission's official TEDB database: standard, reduced, super-reduced and parking rates, the goods and services categories for each rate, and regional rates (Canary Islands, Azores, Madeira, Corsica...). |
| `amount_in_words` | 🆓 Free | Amount in words for invoices, cheques and contracts following Spanish RAE rules (veintiún, cien/ciento, un millón de euros), in euros, dollars or plain numbers, up to trillions. English output too. Parses 1.234,50 and 1,234.50. |
| `barcode_isbn_validate` | 🆓 Free | Validates barcodes and identifiers: EAN-8, EAN-13/GTIN-13, UPC-A, GTIN-14, ISBN-10, ISBN-13 (converts ISBN-10 to 13 and back) and ISSN. Returns the correct check digit, the GS1 prefix (country or organization that issued it) and the ISBN language area. |
| `sunrise_sunset` | 🆓 Free | Sunrise, sunset, solar noon, civil/nautical/astronomical twilight, day length and moon phase (illumination and next phases) for any place and date, in local time and UTC. NOAA astronomical algorithm; handles polar night and midnight sun. |
| `distance_between_places` | 🆓 Free | Straight-line distance between two places or coordinates (km, miles, nautical miles; WGS84 ellipsoid and haversine), initial and final bearing, midpoint and rough flight time. Accepts place names (geocoded with OpenStreetMap) or lat/lon. |
| `email_validate` | 🆓 Free | Validates an email address without sending anything: RFC syntax, domain with MX or A records (detects null MX and non-existent domains), disposable or temporary email, free provider, role address (info@, admin@...) and common typos (gmial.com to gmail.com). |
| `unit_convert` | 🆓 Free | Converts units with exact factors: length, mass, volume (US and imperial), area, temperature, speed, pressure, energy, power (hp, PS), data (kB vs KiB, bit/byte), time, angle and fuel economy (l/100 km to mpg). Without 'a' returns every equivalent. |
| `country_info` | 🆓 Free | Country profile by ISO2/ISO3 code or Spanish/English name: official name, capital, currencies, languages, calling code, TLD, time zones, EU/euro/Schengen/NATO membership, population, area and GDP (World Bank) and bordering countries. |
| `text_statistics` | 🆓 Free | Exact text statistics (LLMs miscount because they see tokens): characters, words, sentences, paragraphs, reading time, approximate tokens, language (es, en, pt, fr, it, de, ca), readability (Fernández Huerta or Flesch) and most frequent words. |
| `spain_company_history` | ⭐ Premium | Spanish company registry (BORME) history for a company: incorporation, directors and officers, capital changes, address, dissolution. Official Spain business register data with PDF links. |
| `spain_new_companies` | ⭐ Premium | Newly incorporated Spanish companies from the official business register (BORME), filterable by province, dates and business activity keywords. Capital, address and corporate purpose. Sales leads. |
| `spain_company_filings_by_date` | ⭐ Premium | All Spanish company registry (BORME) filings published on a date, filterable by province and filing type: dissolutions, insolvency, appointments, capital changes. |
| `website_security_audit` | ⭐ Premium | Website security audit for a domain: HTTPS/TLS certificate, security headers, email spoofing protection (SPF, DMARC, DKIM) and DNS. A-F grade with actionable recommendations. |
| `spain_cadastre_property` | ⭐ Premium | Spanish land registry (Catastro) lookup by cadastral reference, coordinates or street address: property use, built area, year built, parcel area, building units and map link. Real estate data for Spain, no owner data. |
| `spain_public_grants` | ⭐ Premium | Spain public grants and subsidies search (BDNS national database) by keywords, government level and region: application window status (open, upcoming, closed), budget, eligible beneficiaries, sectors and official links. |
| `spain_public_tenders` | ⭐ Premium | Spain public procurement tenders (official Public Sector Contracting Platform) by keywords, province or NUTS code, CPV code, contract type and amount. Open tenders sorted by deadline, with buyer, budget and official link. B2B leads. |
| `spain_official_gazette_boe` | ⭐ Premium | Search Spain's Official State Gazette (BOE) from the last 4 months by keywords, section (laws and regulations, appointments, public job exams, other provisions, procurement notices, official announcements, Constitutional Court), ministry and dates. Title, section, issuing body and official HTML/PDF links. |
| `eu_funding_calls` | ⭐ Premium | Open and upcoming European Union funding calls (Horizon Europe, Digital Europe, Erasmus+, EU4Health, Creative Europe, European Defence Fund...) by keywords, programme and status, sorted by deadline. Budget, number of grants, amount per project and EU Funding & Tenders portal link. |
| `eu_public_tenders_ted` | ⭐ Premium | Open public procurement tenders across the EU (TED, Official Journal of the EU) by keywords, buyer country, CPV code and publication date, sorted by deadline. Original and English title, buyer, city, estimated value, CPV codes and official link. |

## Data sources

Official open-data sources only, returned with a link to the original: Agencia Estatal BOE, Spanish Ministry of Finance (PLACSP), IGAE (BDNS),
Catastro, INE, Red Eléctrica, Spanish Ministry for the Ecological Transition, European Commission (VIES, Funding & Tenders),
Publications Office of the EU (TED), European Central Bank, Spanish Tax Agency (AEAT), CartoCiudad and IGN, AEMET, Nager.Date and OurAirports;
Spanish regional gazettes, the Basque provincial councils and Government of Navarre (INSPIRE); INCM and IPMA (Portugal); DILA (JORF, BODACC, BOAMP), INSEE, IGN, BAN and API Géo (France);
Istituto Poligrafico e Zecca dello Stato (Italy); German Federal Ministry of Justice and DWD via Bright Sky (Germany); deps.dev, OSV.dev, endoflife.date and GitHub;
national official gazettes of 21 more EU countries, national company registers and GLEIF, Eurostat, MET Norway, EMSC, Energy-Charts (Fraunhofer ISE),
Energi Data Service, Elering, OMIE, the European Commission TEDB, the World Bank and © OpenStreetMap contributors (Nominatim, ODbL).
No personal-data search: the BORME is searchable by company only, and BOE sections about private individuals are excluded.

## License

MIT
