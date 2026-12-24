import { recordSchema } from "./record";
import { spaceSchema } from "./space";
import { partnerLogoSchema } from "./partnerLogo";
import { eventDateSchema } from "./eventDate";
import { studioProjectSchema } from "./studioProject";
import { careGuideSchema } from "./careGuide";
import { siteSettingsSchema } from "./siteSettings";

export const schemaTypes = [
  siteSettingsSchema,
  recordSchema,
  spaceSchema,
  partnerLogoSchema,
  eventDateSchema,
  studioProjectSchema,
  careGuideSchema,
];
