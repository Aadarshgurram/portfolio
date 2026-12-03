/**
 * Copies your certificate PDFs from C:\certificates into public/certificates
 * (with clean file names) so the website can show and link them.
 *
 *  - Runs automatically before `npm run dev` and `npm run build`.
 *  - Only COPIES. Your original files in C:\certificates are never touched.
 *  - If C:\certificates doesn't exist (e.g. on Vercel) it just skips.
 *  - Run it by hand any time with:  npm run sync-certs
 *  - Different source folder?  set CERT_SOURCE, e.g.  set CERT_SOURCE=D:\my-certs
 *
 * To add a new certificate: put the PDF in C:\certificates, add a line to FILES
 * below, then add a matching entry in src/data/portfolio.js (the `file` field).
 */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = process.env.CERT_SOURCE || "C:\\certificates";
const TARGET = join(root, "public", "certificates");

// original file name in C:\certificates  ->  clean name used on the website
const FILES = {
  "Aadarsh_Servicenow_CAD.pdf": "servicenow-cad.pdf",
  "Aadarsh_servicenow_CSA.pdf": "servicenow-csa.pdf",
  "infosys - internship.pdf": "infosys-internship-6.pdf",
  "Gurram_Aadarsh_BlackBucks.pdf": "blackbucks-ai-ml-internship.pdf",
  "AI_Fundamentals_Language_and_Vision_in_AI.pdf": "ibm-ai-fundamentals.pdf",
  "IBM certificate.pdf": "ibm-getting-started-ai.pdf",
  "prompt engineering.pdf": "ibm-prompt-engineering.pdf",
  "Deloitte.pdf": "deloitte-job-simulation.pdf",
  "Accenture.pdf": "accenture-job-simulation.pdf",
  "Gurram Aadarsh - Certificate.pdf": "freedom-with-ai-masterclass.pdf",
  "Gurram Aadarsh .pdf": "codtech-hackathon.pdf",
  "Excel for beginners.pdf": "davidsonx-excel-for-beginners.pdf",
  "Infosys- Ai primer Certificate.pdf": "infosys-ai-primer.pdf",
  "Infosys- AI.pdf": "infosys-intro-ai.pdf",
  "Infosys-NLP.pdf": "infosys-nlp.pdf",
  "Infosys Deep learning.pdf": "infosys-deep-learning.pdf",
  "Infosys Computer vision.pdf": "infosys-computer-vision.pdf",
  "Infosys datascience certificate.pdf": "infosys-data-science.pdf",
  "Infosys - RPA.pdf": "infosys-rpa.pdf",
  "infosys python certificate.pdf": "infosys-python.pdf",
};

if (!existsSync(SOURCE)) {
  console.log(`[certificates] "${SOURCE}" not found, skipping copy.`);
  process.exit(0);
}

mkdirSync(TARGET, { recursive: true });

let copied = 0;
const missing = [];
for (const [from, to] of Object.entries(FILES)) {
  const src = join(SOURCE, from);
  if (!existsSync(src)) {
    missing.push(from);
    continue;
  }
  copyFileSync(src, join(TARGET, to));
  copied++;
}

console.log(`[certificates] copied ${copied} file(s) to public/certificates`);
if (missing.length) console.log(`[certificates] not found in ${SOURCE}: ${missing.join(", ")}`);
