import { validateEmail } from "./utils";

export const emptyDetails = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  country: "GB",
  postalCode: "",
};

export const countries = [
  ["AU", "Australia"], ["AT", "Austria"], ["BE", "Belgium"], ["BR", "Brazil"],
  ["CA", "Canada"], ["DK", "Denmark"], ["EG", "Egypt"], ["FI", "Finland"],
  ["FR", "France"], ["DE", "Germany"], ["GH", "Ghana"], ["GR", "Greece"],
  ["HK", "Hong Kong"], ["IN", "India"], ["IE", "Ireland"], ["IT", "Italy"],
  ["JP", "Japan"], ["KE", "Kenya"], ["MY", "Malaysia"], ["MX", "Mexico"],
  ["NL", "Netherlands"], ["NZ", "New Zealand"], ["NG", "Nigeria"],
  ["NO", "Norway"], ["PL", "Poland"], ["PT", "Portugal"], ["QA", "Qatar"],
  ["RW", "Rwanda"], ["SA", "Saudi Arabia"], ["SG", "Singapore"],
  ["ZA", "South Africa"], ["KR", "South Korea"], ["ES", "Spain"],
  ["SE", "Sweden"], ["CH", "Switzerland"], ["AE", "United Arab Emirates"],
  ["GB", "United Kingdom"], ["US", "United States"],
];

export const countryName = (code) =>
  countries.find(([id]) => id === code)?.[1] ?? code;

// Addresses in these countries need a state; the others may leave it out.
const STATE_REQUIRED = new Set(["AU", "BR", "CA", "IN", "MY", "MX", "NG", "US"]);
// Postal codes are not used, or not expected, in these.
const POSTAL_OPTIONAL = new Set([
  "AE", "EG", "GH", "HK", "IE", "KE", "NG", "QA", "RW",
]);

export const isRequired = (field, country) =>
  field === "state"
    ? STATE_REQUIRED.has(country)
    : field === "postalCode"
      ? !POSTAL_OPTIONAL.has(country)
      : true;

const missing = {
  name: "Enter your full name.",
  phone: "Enter a phone number.",
  address: "Enter your delivery address.",
  city: "Enter a town or city.",
  state: "Enter a state or region.",
  country: "Choose a country.",
  postalCode: "Enter a postal code.",
};

export function validateField(field, details) {
  const value = details[field].trim();
  if (field === "email") return validateEmail(value);
  if (!value) return isRequired(field, details.country) ? missing[field] : "";
  if (field === "phone" && !/^\+?[\d\s().-]{7,20}$/.test(value))
    return "Use digits only, with an optional + at the start.";
  if (field === "postalCode" && !/^[a-z\d][a-z\d\s-]{1,9}$/i.test(value))
    return "Check the postal code.";
  return "";
}

/** Returns messages keyed by field, containing only the fields with a problem. */
export function validateDetails(details) {
  return Object.fromEntries(
    Object.keys(details)
      .map((field) => [field, validateField(field, details)])
      .filter(([, message]) => message),
  );
}
