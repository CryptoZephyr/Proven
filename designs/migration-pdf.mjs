import { createElement as h } from "react";
import { migrationPdf } from "../templates/migration-pdf.mjs";

export default function MigrationPdf() {
  return h(migrationPdf, migrationPdf.example);
}
