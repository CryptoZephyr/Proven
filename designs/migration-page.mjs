import { createElement as h } from "react";
import { migrationPage } from "../templates/migration-page.mjs";

export default function MigrationPage() {
  return h(migrationPage, migrationPage.example);
}
