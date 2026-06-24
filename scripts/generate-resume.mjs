import fs from "fs";
import { mdToPdf } from "md-to-pdf";

const css = fs.readFileSync("resume/resume.css", "utf8");
const pdf = await mdToPdf(
  { path: "resume/resume.md" },
  { css, pdf_options: { format: "A4", margin: "10mm 12mm" } },
);

if (!pdf?.content) {
  throw new Error("PDF generation failed");
}

fs.writeFileSync("public/nahid-faraji-resume.pdf", pdf.content);
console.log(`Generated public/nahid-faraji-resume.pdf (${pdf.content.length} bytes)`);
