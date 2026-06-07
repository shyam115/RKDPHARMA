import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";

export const homeContentTable = pgTable("home_content", {
  id: serial("id").primaryKey(),
  heroHeadline: text("hero_headline").notNull(),
  heroSubheading: text("hero_subheading").notNull(),
  heroCta1: text("hero_cta1").notNull(),
  heroCta2: text("hero_cta2").notNull(),
  introTitle: text("intro_title"),
  introText: text("intro_text"),
  whyChooseTitle: text("why_choose_title"),
  whyChoosePoints: text("why_choose_points"),
});

export const aboutContentTable = pgTable("about_content", {
  id: serial("id").primaryKey(),
  story: text("story").notNull(),
  vision: text("vision").notNull(),
  mission: text("mission").notNull(),
  values: text("values").notNull(),
  infrastructure: text("infrastructure"),
  distributionNetwork: text("distribution_network"),
  qualityAssurance: text("quality_assurance"),
  certifications: text("certifications"),
  timeline: text("timeline"),
});

export const contactInfoTable = pgTable("contact_info", {
  id: serial("id").primaryKey(),
  address: text("address").notNull(),
  email: text("email").notNull(),
  phone1: text("phone1"),
  phone2: text("phone2"),
  whatsapp: text("whatsapp"),
  mapEmbedUrl: text("map_embed_url"),
});

export const companyStatsTable = pgTable("company_stats", {
  id: serial("id").primaryKey(),
  yearsInBusiness: integer("years_in_business").notNull(),
  totalProducts: integer("total_products").notNull(),
  brandsDealt: integer("brands_dealt").notNull(),
  citiesServed: integer("cities_served").notNull(),
  happyClients: integer("happy_clients").notNull(),
});
