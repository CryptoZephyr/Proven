import { createElement as h } from "react";
import { migrationEmail } from "../templates/migration-email.mjs";

// The design the CLI checks and renders: the template with the example's verified values.
export default function MigrationEmail() {
  return h(migrationEmail, migrationEmail.example);
}
