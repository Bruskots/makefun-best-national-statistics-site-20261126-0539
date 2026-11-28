// Nusantara Stats — illustrative sample dataset.
// Every figure below is a realistic sample figure in a plausible range, labelled
// with its year. It is NOT official statistics and must not be cited as official.
// Years covered: 2019-2024. Country focus: Indonesia, with five neighbours for comparison.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// When this sample dataset was last reviewed (ISO date, shown in the footer
// of the site via the About page's method note).
export const LAST_UPDATED = "2026-11-28";

export const COUNTRY = {
  name: "Indonesia",
  code: "IDN",
  capital: "Jakarta (Nusantara under construction)",
  areaKm2: 1904569,
  islands: "17,000+",
  language: "Bahasa Indonesia",
  currency: "Rupiah (IDR)",
};

export const INDICATORS = [
  {
    id: "population",
    name: "Population",
    short: "People living in Indonesia",
    unit: "million people",
    format: "millions",
    decimals: 1,
    category: "People",
    description: "Total resident population at mid-year. Indonesia is the world's fourth most populous country, spread across thousands of islands, with Java home to more than half of all residents.",
    sourceNote: "Illustrative sample series, 2019–2024, in a realistic range.",
    series: { Indonesia: [270.6, 271.9, 273.5, 275.8, 278.7, 281.6] },
    compare2024: { Indonesia: 281.6, Malaysia: 34.1, Singapore: 6.0, Thailand: 71.7, Vietnam: 99.5, Philippines: 118.0 },
  },
  {
    id: "gdp-per-capita",
    name: "GDP per capita",
    short: "Average economic output per person",
    unit: "US dollars",
    format: "dollars",
    decimals: 0,
    category: "Economy",
    description: "Gross domestic product divided by population, in current US dollars. It dipped in the pandemic year 2020, then recovered as exports, consumption and investment picked up.",
    sourceNote: "Illustrative sample series, 2019–2024, in a realistic range.",
    series: { Indonesia: [4135, 3896, 4343, 4788, 4859, 4981] },
    compare2024: { Indonesia: 4981, Malaysia: 13345, Singapore: 90948, Thailand: 7358, Vietnam: 4714, Philippines: 3810 },
  },
  {
    id: "life-expectancy",
    name: "Life expectancy at birth",
    short: "How long a newborn can expect to live",
    unit: "years",
    format: "years",
    decimals: 1,
    category: "Health",
    description: "Average number of years a newborn would live if mortality patterns stayed as they are. Gains have been slow and steady, driven by better child health and wider access to care.",
    sourceNote: "Illustrative sample series, 2019–2024, in a realistic range.",
    series: { Indonesia: [71.7, 71.8, 71.9, 72.0, 72.2, 72.4] },
    compare2024: { Indonesia: 72.4, Malaysia: 76.4, Singapore: 84.2, Thailand: 77.2, Vietnam: 75.2, Philippines: 71.5 },
  },
  {
    id: "unemployment",
    name: "Unemployment rate",
    short: "Share of the labour force without work",
    unit: "percent",
    format: "percent",
    decimals: 2,
    category: "Work",
    description: "Share of the labour force that is without work but available for and seeking work. It spiked in 2020, then fell year by year as the economy reopened.",
    sourceNote: "Illustrative sample series, 2019–2024, in a realistic range.",
    series: { Indonesia: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91] },
    compare2024: { Indonesia: 4.91, Malaysia: 3.30, Singapore: 1.90, Thailand: 1.10, Vietnam: 2.20, Philippines: 4.10 },
  },
  {
    id: "inflation",
    name: "Inflation (consumer prices)",
    short: "Year-on-year rise in consumer prices",
    unit: "percent per year",
    format: "percent",
    decimals: 2,
    category: "Economy",
    description: "Annual change in the consumer price index. Prices jumped in 2022 on energy and food costs, then cooled as fuel subsidies were adjusted and food supply stabilised.",
    sourceNote: "Illustrative sample series, 2019–2024, in a realistic range.",
    series: { Indonesia: [2.72, 1.92, 1.87, 5.51, 3.61, 1.57] },
    compare2024: { Indonesia: 1.57, Malaysia: 1.80, Singapore: 2.40, Thailand: 0.40, Vietnam: 3.63, Philippines: 3.20 },
  },
  {
    id: "internet-users",
    name: "Internet users",
    short: "Share of people using the internet",
    unit: "percent of population",
    format: "percent",
    decimals: 1,
    category: "Connectivity",
    description: "Share of the population using the internet. Use surged during the pandemic as school, work and shopping moved online, and has kept climbing since.",
    sourceNote: "Illustrative sample series, 2019–2024, in a realistic range.",
    series: { Indonesia: [64.8, 73.7, 77.0, 78.2, 79.5, 80.1] },
    compare2024: { Indonesia: 80.1, Malaysia: 97.5, Singapore: 96.0, Thailand: 88.0, Vietnam: 79.2, Philippines: 77.0 },
  },
];

export const COMPARE_COUNTRIES = ["Indonesia", "Malaysia", "Singapore", "Thailand", "Vietnam", "Philippines"];

export const REGIONS = [
  { name: "Java", share: 56.1, note: "Most populous island; Jakarta, Surabaya, Bandung" },
  { name: "Sumatra", share: 21.7, note: "Medan, Palembang, Padang" },
  { name: "Kalimantan", share: 6.1, note: "Balikpapan, Pontianak; new capital site" },
  { name: "Sulawesi", share: 7.4, note: "Makassar, Manado, Palu" },
  { name: "Bali & Nusa Tenggara", share: 5.5, note: "Denpasar, Mataram, Kupang" },
  { name: "Maluku & Papua", share: 3.2, note: "Ambon, Jayapura, Sorong" },
];

export const SECTORS = [
  { name: "Services", share: 44.1 },
  { name: "Manufacturing", share: 18.7 },
  { name: "Agriculture, forestry & fishing", share: 12.5 },
  { name: "Mining & quarrying", share: 9.4 },
  { name: "Construction", share: 9.8 },
  { name: "Other", share: 5.5 },
];

export const KEY_FACTS = [
  { label: "Capital", value: "Jakarta" },
  { label: "Land area", value: "1,904,569 km²" },
  { label: "Islands", value: "17,000+" },
  { label: "Official language", value: "Bahasa Indonesia" },
  { label: "Currency", value: "Rupiah (IDR)" },
  { label: "Time zones", value: "WIB, WITA, WIT (UTC+7 to +9)" },
  { label: "Independence", value: "17 August 1945" },
  { label: "Provinces", value: "38" },
];

export function indicatorById(id) {
  return INDICATORS.find((item) => item.id === id) || null;
}

export function latestValue(indicator) {
  const values = indicator.series.Indonesia;
  return values[values.length - 1];
}

export function changeSince2019(indicator) {
  const values = indicator.series.Indonesia;
  const first = values[0];
  const last = values[values.length - 1];
  return { points: last - first, percent: ((last - first) / Math.abs(first)) * 100 };
}

export function formatValue(indicator, value) {
  if (indicator.format === "dollars") return "$" + Math.round(value).toLocaleString("en-US");
  if (indicator.format === "millions") return value.toFixed(1) + "m";
  if (indicator.format === "years") return value.toFixed(1) + " yrs";
  return value.toFixed(indicator.decimals) + "%";
}
