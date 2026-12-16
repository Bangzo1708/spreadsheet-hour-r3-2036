import { writeFileSync } from "node:fs";

const text = `STOP RECONCILING INVOICES BY EYE (Google Sheets)

Paste in D2 — it spills every unpaid invoice ID:
=IFERROR(FILTER(A2:A,A2:A<>"",ISNA(MATCH(A2:A,B2:B,0))),"All matched")

Example
A Invoices | B Paid IDs | D Result
INV-101    | INV-102    | INV-101
INV-102    | INV-104    | INV-103
INV-103    |            |
INV-104    |            |

Use it when: month-end, matching hundreds of invoice IDs against payments. No VLOOKUP column to drag, sort, or filter by hand — add rows and the unpaid list updates itself.

Error checklist
- #REF! result blocked: something sits below D2. Clear column D under the formula so the list can spill.
- Everything shows unpaid: ranges swapped. First range = invoices, second = paid IDs; both must start at row 2.
- One ID falsely unpaid: text vs number ("0101" is not 101). Format both ID columns as the same type.
- Blank rows: blank invoices are already ignored by A2:A<>""; blank paid cells are harmless.
- "All matched": nothing is unpaid. Done.`;

const out = process.env.ENTRY_OUT || "/output/entry.txt";
writeFileSync(out, text);
