import { define_subject } from "@opus-perpetuus/imperium-core-kit";
import pkg from "../package.json" with { type: "json" };
import { cfdi_module } from "./modules/cfdi/cfdi.routes.ts";
import { cfdi_catalog_module } from "./modules/cfdi-catalog/cfdi-catalog.routes.ts";
import { cfdi_document_module } from "./modules/cfdi-document/cfdi-document.routes.ts";
import { cfdi_issuer_profile_module } from "./modules/cfdi-issuer-profile/cfdi-issuer-profile.routes.ts";
import { seed_demo } from "./seed.ts";
import { CORONIUM_LOGO_ICON } from "./logo/coronium-logo.ts";

export const SUBJECT = define_subject({
  id: "SUBJECT-facturacion-electronica",
  name: "Facturación electrónica",
  icon: CORONIUM_LOGO_ICON,
  version: pkg.version,
  image: `ghcr.io/opus-perpetuus/subject-facturacion-electronica:${pkg.version}`,
  compat: { nox: ">=13.83.0", kit: "^13.0.0" },
  requires: { core: "13.83.0", front: "13.83.0" },
  schema_version: 1,
  menu_root: {
    id: "facturacion-electronica.root",
    label: "Facturación electrónica",
    order: 0,
  },
  modules: [cfdi_module, cfdi_catalog_module, cfdi_document_module, cfdi_issuer_profile_module],
  seed: seed_demo,
});

export const KIRLET = SUBJECT;
