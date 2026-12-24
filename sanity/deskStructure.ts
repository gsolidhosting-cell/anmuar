import type { StructureResolver } from "sanity/structure";

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title("ANMUAR CMS")
    .items([
      S.listItem()
        .title("Site Settings, Hero & Store Mode")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Global Site Settings")
        ),
      S.divider(),
      S.documentTypeListItem("record").title("01 · Records (Digital & Vinyl)"),
      S.divider(),
      S.documentTypeListItem("space").title("02 · Spaces & Installations"),
      S.documentTypeListItem("partnerLogo").title("02B · Selected Collaborations (Logos)"),
      S.documentTypeListItem("eventDate").title("02C · Upcoming Dates & Showcases"),
      S.divider(),
      S.documentTypeListItem("studioProject").title("03 · Studio Projects"),
      S.documentTypeListItem("careGuide").title("04 · Care Guides"),
    ]);
