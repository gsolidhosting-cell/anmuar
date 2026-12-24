import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";
import { deskStructure } from "./deskStructure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "demo-anmuar-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "anmuar-studio-cms",
  title: "ANMUAR Editorial & Catalogue CMS",
  basePath: "/studio-cms",
  projectId,
  dataset,
  plugins: [structureTool({ structure: deskStructure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
