/** Lagos delivery zones (launch market). Drives delivery fee + windows. */
export const LAGOS_ZONES = [
  "Lekki / Ajah",
  "Victoria Island / Ikoyi",
  "Ikeja / GRA",
  "Yaba / Surulere",
  "Gbagada / Magodo",
  "Festac / Amuwo",
] as const;

export const DELIVERY_WINDOWS = [
  "5am – 7am",
  "7am – 10am",
  "9am – 11am",
  "12pm – 3pm",
  "4pm – 7pm",
] as const;

export const VENDOR_PLANS = [
  { id: "standard", name: "Standard", priceKobo: 1_500_000 },
  { id: "premium", name: "Premium", priceKobo: 3_500_000 },
] as const;

export const ACCOUNT_TYPE_COOKIE = "fs-account-type";
export const ROLE_COOKIE = "fs-role";
