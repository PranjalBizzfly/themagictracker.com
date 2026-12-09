/**
 * Shared country data for phone fields: ISO code, name, dial code and the
 * allowed national-number length. Unknown lengths fall back to 6-15 digits.
 * Row format: ISO|Name|DialDigits|min-max (length part optional).
 */
const RAW = `
AF|Afghanistan|93|9
AX|Aland Islands|358|5-12
AL|Albania|355|8-9
DZ|Algeria|213|8-9
AS|American Samoa|1684|7
AD|Andorra|376|6-9
AO|Angola|244|9
AI|Anguilla|1264|7
AG|Antigua and Barbuda|1268|7
AR|Argentina|54|10-11
AM|Armenia|374|8
AW|Aruba|297|7
AU|Australia|61|9
AT|Austria|43|10-11
AZ|Azerbaijan|994|9
BS|Bahamas|1242|7
BH|Bahrain|973|8
BD|Bangladesh|880|10
BB|Barbados|1246|7
BY|Belarus|375|9
BE|Belgium|32|8-9
BZ|Belize|501|7
BJ|Benin|229|8-10
BM|Bermuda|1441|7
BT|Bhutan|975|7-8
BO|Bolivia|591|8
BA|Bosnia and Herzegovina|387|8
BW|Botswana|267|7-8
BR|Brazil|55|10-11
IO|British Indian Ocean Territory|246|7
VG|British Virgin Islands|1284|7
BN|Brunei|673|7
BG|Bulgaria|359|8-9
BF|Burkina Faso|226|8
BI|Burundi|257|8
KH|Cambodia|855|8-9
CM|Cameroon|237|9
CA|Canada|1|10
CV|Cape Verde|238|7
BQ|Caribbean Netherlands|599|7
KY|Cayman Islands|1345|7
CF|Central African Republic|236|8
TD|Chad|235|8
CL|Chile|56|9
CN|China|86|11
CX|Christmas Island|61|9
CC|Cocos Islands|61|9
CO|Colombia|57|10
KM|Comoros|269|7
CD|Congo (DRC)|243|9
CG|Congo (Republic)|242|9
CK|Cook Islands|682|5
CR|Costa Rica|506|8
CI|Cote d'Ivoire|225|8-10
HR|Croatia|385|8-9
CU|Cuba|53|8
CW|Curacao|599|7-8
CY|Cyprus|357|8
CZ|Czechia|420|9
DK|Denmark|45|8
DJ|Djibouti|253|8
DM|Dominica|1767|7
DO|Dominican Republic|1809|7
EC|Ecuador|593|8-9
EG|Egypt|20|9-10
SV|El Salvador|503|8
GQ|Equatorial Guinea|240|9
ER|Eritrea|291|7
EE|Estonia|372|7-8
SZ|Eswatini|268|8
ET|Ethiopia|251|9
FK|Falkland Islands|500|5
FO|Faroe Islands|298|6
FJ|Fiji|679|7
FI|Finland|358|5-12
FR|France|33|9
GF|French Guiana|594|9
PF|French Polynesia|689|8
GA|Gabon|241|7-8
GM|Gambia|220|7
GE|Georgia|995|9
DE|Germany|49|7-12
GH|Ghana|233|9
GI|Gibraltar|350|8
GR|Greece|30|10
GL|Greenland|299|6
GD|Grenada|1473|7
GP|Guadeloupe|590|9
GU|Guam|1671|7
GT|Guatemala|502|8
GG|Guernsey|44|10
GN|Guinea|224|8-9
GW|Guinea-Bissau|245|7-9
GY|Guyana|592|7
HT|Haiti|509|8
HN|Honduras|504|8
HK|Hong Kong|852|8
HU|Hungary|36|8-9
IS|Iceland|354|7
IN|India|91|10
ID|Indonesia|62|8-12
IR|Iran|98|10
IQ|Iraq|964|10
IE|Ireland|353|7-9
IM|Isle of Man|44|10
IL|Israel|972|8-9
IT|Italy|39|6-11
JM|Jamaica|1876|7
JP|Japan|81|9-10
JE|Jersey|44|10
JO|Jordan|962|8-9
KZ|Kazakhstan|7|10
KE|Kenya|254|9
KI|Kiribati|686|5-8
XK|Kosovo|383|8-9
KW|Kuwait|965|8
KG|Kyrgyzstan|996|9
LA|Laos|856|8-10
LV|Latvia|371|8
LB|Lebanon|961|7-8
LS|Lesotho|266|8
LR|Liberia|231|7-9
LY|Libya|218|9-10
LI|Liechtenstein|423|7-9
LT|Lithuania|370|8
LU|Luxembourg|352|6-9
MO|Macau|853|8
MG|Madagascar|261|9
MW|Malawi|265|7-9
MY|Malaysia|60|9-10
MV|Maldives|960|7
ML|Mali|223|8
MT|Malta|356|8
MH|Marshall Islands|692|7
MQ|Martinique|596|9
MR|Mauritania|222|8
MU|Mauritius|230|7-8
YT|Mayotte|262|9
MX|Mexico|52|10
FM|Micronesia|691|7
MD|Moldova|373|8
MC|Monaco|377|8-9
MN|Mongolia|976|8
ME|Montenegro|382|8
MS|Montserrat|1664|7
MA|Morocco|212|9
MZ|Mozambique|258|9
MM|Myanmar|95|7-10
NA|Namibia|264|7-9
NR|Nauru|674|7
NP|Nepal|977|10
NL|Netherlands|31|9
NC|New Caledonia|687|6
NZ|New Zealand|64|8-10
NI|Nicaragua|505|8
NE|Niger|227|8
NG|Nigeria|234|8-10
NU|Niue|683|4
NF|Norfolk Island|672|6
KP|North Korea|850|8-10
MK|North Macedonia|389|8
MP|Northern Mariana Islands|1670|7
NO|Norway|47|8
OM|Oman|968|8
PK|Pakistan|92|10
PW|Palau|680|7
PS|Palestine|970|9
PA|Panama|507|7-8
PG|Papua New Guinea|675|7-8
PY|Paraguay|595|9
PE|Peru|51|9
PH|Philippines|63|10
PL|Poland|48|9
PT|Portugal|351|9
PR|Puerto Rico|1787|7
QA|Qatar|974|8
RE|Reunion|262|9
RO|Romania|40|9
RU|Russia|7|10
RW|Rwanda|250|9
BL|Saint Barthelemy|590|9
SH|Saint Helena|290|4-5
KN|Saint Kitts and Nevis|1869|7
LC|Saint Lucia|1758|7
MF|Saint Martin|590|9
PM|Saint Pierre and Miquelon|508|6
VC|Saint Vincent and the Grenadines|1784|7
WS|Samoa|685|5-7
SM|San Marino|378|6-10
ST|Sao Tome and Principe|239|7
SA|Saudi Arabia|966|9
SN|Senegal|221|9
RS|Serbia|381|8-9
SC|Seychelles|248|7
SL|Sierra Leone|232|8
SG|Singapore|65|8
SX|Sint Maarten|1721|7
SK|Slovakia|421|9
SI|Slovenia|386|8
SB|Solomon Islands|677|5-7
SO|Somalia|252|7-9
ZA|South Africa|27|9
KR|South Korea|82|9-10
SS|South Sudan|211|9
ES|Spain|34|9
LK|Sri Lanka|94|9
SD|Sudan|249|9
SR|Suriname|597|6-7
SJ|Svalbard and Jan Mayen|47|8
SE|Sweden|46|7-10
CH|Switzerland|41|9
SY|Syria|963|8-9
TW|Taiwan|886|9
TJ|Tajikistan|992|9
TZ|Tanzania|255|9
TH|Thailand|66|8-9
TL|Timor-Leste|670|7-8
TG|Togo|228|8
TK|Tokelau|690|4
TO|Tonga|676|5-7
TT|Trinidad and Tobago|1868|7
TN|Tunisia|216|8
TR|Turkey|90|10
TM|Turkmenistan|993|8
TC|Turks and Caicos Islands|1649|7
TV|Tuvalu|688|5-6
UG|Uganda|256|9
UA|Ukraine|380|9
AE|United Arab Emirates|971|9
GB|United Kingdom|44|9-10
US|United States|1|10
VI|US Virgin Islands|1340|7
UY|Uruguay|598|8
UZ|Uzbekistan|998|9
VU|Vanuatu|678|5-7
VA|Vatican City|39|6-11
VE|Venezuela|58|10
VN|Vietnam|84|9-10
WF|Wallis and Futuna|681|6
EH|Western Sahara|212|9
YE|Yemen|967|7-9
ZM|Zambia|260|9
ZW|Zimbabwe|263|9
`;

export interface Country {
  code: string;
  name: string;
  /** With plus sign, e.g. "+91". */
  dial: string;
  flag: string;
  /** Allowed national-number digit counts (inclusive). */
  min: number;
  max: number;
}

export const FALLBACK_MIN = 6;
export const FALLBACK_MAX = 15;

export function flagEmoji(code: string): string {
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

export const COUNTRIES: Country[] = RAW.trim()
  .split("\n")
  .map((line) => {
    const [code, name, dial, len] = line.split("|");
    const [a, b] = (len ?? "").split("-").map(Number);
    const min = a || FALLBACK_MIN;
    const max = b || a || FALLBACK_MAX;
    return { code, name, dial: `+${dial}`, flag: flagEmoji(code), min, max };
  })
  .sort((x, y) => x.name.localeCompare(y.name));

export const DEFAULT_COUNTRY = "IN";

/** Looks up by ISO code. Falls back to India. */
export function getCountry(code: string): Country {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES.find((c) => c.code === DEFAULT_COUNTRY)!;
}

/** Matches a typed query against name, ISO code or dial code ("ind", "+91", "91"). */
export function searchCountries(query: string): Country[] {
  const q = query.trim().toLowerCase();
  if (!q) return COUNTRIES;
  const digits = q.replace(/^\+/, "");
  const numeric = /^\d+$/.test(digits);
  const starts: Country[] = [];
  const rest: Country[] = [];
  for (const c of COUNTRIES) {
    if (numeric) {
      if (c.dial.slice(1).startsWith(digits)) starts.push(c);
      continue;
    }
    const name = c.name.toLowerCase();
    if (name.startsWith(q) || c.code.toLowerCase() === q) starts.push(c);
    else if (name.includes(q)) rest.push(c);
  }
  return [...starts, ...rest];
}
