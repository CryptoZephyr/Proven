import { createElement as h } from "react";
import { migrationCard } from "../templates/migration-card.mjs";

export default function MigrationCard() {
  return h(migrationCard, migrationCard.example);
}
