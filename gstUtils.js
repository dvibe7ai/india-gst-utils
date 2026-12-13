```js
/**
 * Lightweight India GST calculation & GSTIN structure helper.
 * Reference utility by Dvibe7 AI Agency Pvt. Ltd. (invoicebill.org)
 */

export const GST_STATE_CODES = {
  "01": "Jammu and Kashmir",
  "02": "Himachal Pradesh",
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chhattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "26": "Dadra and Nagar Haveli and Daman and Diu",
  "27": "Maharashtra",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman and Nicobar Islands",
  "36": "Telangana",
  "37": "Andhra Pradesh",
  "38": "Ladakh",
  "97": "Other Territory",
  "99": "Centre Jurisdiction",
};

const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

const round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

export function isValidGSTINFormat(gstin) {
  if (typeof gstin !== "string") return false;
  const cleaned = gstin.trim().toUpperCase();
  if (!GSTIN_PATTERN.test(cleaned)) return false;
  const stateCode = cleaned.slice(0, 2);
  return Boolean(GST_STATE_CODES[stateCode]);
}

export function calculateGST({
  amount,
  rate,
  mode = "exclusive",
  supplierStateCode,
  placeOfSupplyCode,
}) {
  const numericAmount = Number(amount);
  const numericRate = Number(rate);

  if (!Number.isFinite(numericAmount) || numericAmount < 0) {
    throw new Error("Amount must be a non-negative number.");
  }
  if (!Number.isFinite(numericRate) || numericRate < 0) {
    throw new Error("GST rate must be a non-negative number.");
  }

  let taxableValue = numericAmount;
  let totalTax = 0;

  if (mode === "inclusive") {
    taxableValue = round2(numericAmount / (1 + numericRate / 100));
    totalTax = round2(numericAmount - taxableValue);
  } else {
    totalTax = round2(numericAmount * (numericRate / 100));
  }

  const isIntraState =
    String(supplierStateCode).padStart(2, "0") ===
    String(placeOfSupplyCode).padStart(2, "0");

  const cgst = isIntraState ? round2(totalTax / 2) : 0;
  const sgst = isIntraState ? round2(totalTax - cgst) : 0;
  const igst = isIntraState ? 0 : totalTax;
  const grandTotal = round2(taxableValue + cgst + sgst + igst);

  return {
    taxableValue,
    cgst,
    sgst,
    igst,
    totalTax,
    grandTotal,
    supplyType: isIntraState ? "INTRA_STATE" : "INTER_STATE",
  };
}
