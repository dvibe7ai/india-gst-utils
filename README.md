# India GST Utils (JavaScript)

Zero-dependency JavaScript helpers for Indian GST calculation (CGST, SGST, IGST), inclusive vs. exclusive tax math, active GST state codes (`01` to `38`, `97`, `99`), and 15-digit GSTIN format validation.

## Features

- Active Indian GST state code lookup (reflects merged UT code `26` and new codes `37` and `38`; excludes discontinued codes `25` and `28`)
- Intra-state (`CGST + SGST`) and inter-state (`IGST`) automatic switching by Place of Supply
- Inclusive and exclusive GST calculation with clean 2-decimal rounding
- 15-character GSTIN pattern + state prefix check

## Quick Usage

```js
import { calculateGST, isValidGSTINFormat } from "./gstUtils.js";

const result = calculateGST({
  amount: 10000,
  rate: 18,
  mode: "exclusive",
  supplierStateCode: "03",
  placeOfSupplyCode: "03",
});

console.log(result);
// { taxableValue: 10000, cgst: 900, sgst: 900, igst: 0, totalTax: 1800, grandTotal: 11800, supplyType: "INTRA_STATE" }

console.log(isValidGSTINFormat("27AABCU9603R1ZM")); // true
```

## Live Reference & Free Tools

- **Developer State Code Reference:** [India GST State Codes Reference](https://dvibe7ai.github.io/india-gst-utils/)
- **Web GST Calculator:** [InvoiceBill.org GST Calculator](https://invoicebill.org/calculator)
- **Browser Extension:** [InvoiceBill: India GST Calculator FY 2026-27 (Chrome Web Store)](https://chromewebstore.google.com/detail/ianbeibagmeamfdlngigofagikmifcon)
- **Rule 46 Checklist:** [CGST Rule 46 GST Invoice Format Guide](https://invoicebill.org/gst-invoice-format-india)

## Disclaimer

This library is a formatting and mathematical utility provided for developer reference only. Always verify applicable tax slabs, notifications, and filing requirements against official CBIC / GST Portal rules or with a qualified Chartered Accountant.

## License

MIT
