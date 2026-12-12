import { aboutPage } from "./documents/aboutPage";
import { service } from "./documents/service";
import { siteSettings } from "./documents/siteSettings";
import { testimonial } from "./documents/testimonial";
import { tip } from "./documents/tip";
import { faqItem, galleryItem, processStep, stat, timelineItem, titledText, valueItem } from "./objects";

export const SINGLETON_TYPES = new Set(["siteSettings", "aboutPage"]);

export const schemaTypes = [
  // documentos
  siteSettings,
  aboutPage,
  service,
  testimonial,
  tip,
  // objetos
  titledText,
  processStep,
  faqItem,
  stat,
  timelineItem,
  valueItem,
  galleryItem,
];
