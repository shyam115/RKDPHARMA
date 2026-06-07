import { Router } from "express";
import { db, homeContentTable, aboutContentTable, contactInfoTable, companyStatsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  UpdateHomeContentBody,
  UpdateAboutContentBody,
  UpdateContactInfoBody,
} from "@workspace/api-zod";

const router = Router();

// Home content
router.get("/cms/home", async (_req, res): Promise<void> => {
  let [content] = await db.select().from(homeContentTable).limit(1);
  if (!content) {
    [content] = await db.insert(homeContentTable).values({
      heroHeadline: "Trusted Pharmaceutical Distributor Since 2012",
      heroSubheading: "Providing Life Saving Medicines, Emergency Drugs, Antibiotic Injections and Specialty Healthcare Products Across India.",
      heroCta1: "Explore Products",
      heroCta2: "Contact Us",
      introTitle: "About RKD Pharma",
      introText: "RKD Pharma is a leading pharmaceutical distributor based in Ahmedabad, Gujarat. Since 2012, we have been supplying life-saving drugs and emergency medicines to hospitals, clinics, and healthcare facilities across India with special rates and fast services.",
      whyChooseTitle: "Why Choose RKD Pharma",
      whyChoosePoints: JSON.stringify([
        "Special Rates for all products",
        "Fast Delivery Services",
        "Authentic & Quality Products",
        "Wide range of Life Saving Drugs",
        "Emergency Medicine Specialists",
        "Trusted by leading hospitals since 2012",
      ]),
    }).returning();
  }
  res.json(content);
});

router.patch("/cms/home", async (req, res): Promise<void> => {
  const parsed = UpdateHomeContentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const existing = await db.select().from(homeContentTable).limit(1);
  let content;
  if (existing.length === 0) {
    [content] = await db.insert(homeContentTable).values({
      heroHeadline: parsed.data.heroHeadline ?? "Trusted Pharmaceutical Distributor Since 2012",
      heroSubheading: parsed.data.heroSubheading ?? "",
      heroCta1: parsed.data.heroCta1 ?? "Explore Products",
      heroCta2: parsed.data.heroCta2 ?? "Contact Us",
      ...parsed.data,
    }).returning();
  } else {
    [content] = await db.update(homeContentTable).set(parsed.data).where(eq(homeContentTable.id, existing[0].id)).returning();
  }
  res.json(content);
});

// About content
router.get("/cms/about", async (_req, res): Promise<void> => {
  let [content] = await db.select().from(aboutContentTable).limit(1);
  if (!content) {
    [content] = await db.insert(aboutContentTable).values({
      story: "RKD Pharma was founded in 2012 by Rakesh Patel and Amit Patel with a vision to bridge the gap between pharmaceutical manufacturers and healthcare providers in Gujarat. Starting from a small office in Ranip, Ahmedabad, we have grown into a trusted pharmaceutical distributor serving hospitals and clinics across India.",
      vision: "To be India's most trusted pharmaceutical distributor, ensuring that life-saving medicines reach every patient in need with speed, reliability, and authenticity.",
      mission: "To provide genuine pharmaceutical products at special rates with fast delivery, supporting healthcare professionals in delivering critical care to their patients.",
      values: JSON.stringify(["Integrity", "Speed", "Reliability", "Quality", "Care", "Partnership"]),
      infrastructure: "Our state-of-the-art storage facility in Ranip, Ahmedabad maintains optimal conditions for pharmaceutical storage with temperature-controlled environments.",
      distributionNetwork: "We serve hospitals, ICUs, clinics, and pharmacies across Gujarat and other states, with same-day delivery for emergency medicines in Ahmedabad.",
      qualityAssurance: "All products are sourced directly from licensed manufacturers and are 100% genuine. We maintain strict quality checks at every stage.",
      certifications: "Licensed pharmaceutical distributor under the Drugs and Cosmetics Act. All our products carry valid batch numbers and manufacturing licenses.",
      timeline: JSON.stringify([
        { year: "2012", event: "RKD Pharma founded in Ranip, Ahmedabad" },
        { year: "2014", event: "Expanded product range to include specialty injections" },
        { year: "2016", event: "Started emergency medicine delivery services" },
        { year: "2018", event: "Became authorized distributor for top 15 pharma brands" },
        { year: "2020", event: "Expanded operations during COVID-19, supplying critical care medicines" },
        { year: "2022", event: "10 years of trusted service — 200+ products, 20+ brands" },
        { year: "2024", event: "Continuing to grow with new partnerships and products" },
      ]),
    }).returning();
  }
  res.json(content);
});

router.patch("/cms/about", async (req, res): Promise<void> => {
  const parsed = UpdateAboutContentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const existing = await db.select().from(aboutContentTable).limit(1);
  let content;
  if (existing.length === 0) {
    [content] = await db.insert(aboutContentTable).values({
      story: parsed.data.story ?? "",
      vision: parsed.data.vision ?? "",
      mission: parsed.data.mission ?? "",
      values: parsed.data.values ?? "",
      ...parsed.data,
    }).returning();
  } else {
    [content] = await db.update(aboutContentTable).set(parsed.data).where(eq(aboutContentTable.id, existing[0].id)).returning();
  }
  res.json(content);
});

// Contact info
router.get("/cms/contact-info", async (_req, res): Promise<void> => {
  let [info] = await db.select().from(contactInfoTable).limit(1);
  if (!info) {
    [info] = await db.insert(contactInfoTable).values({
      address: "A-20 Raj Shopping Center, Near Swagat Hall & Umiya Hospital, Ranip, Ahmedabad - 382480",
      email: "rkdpharma73@yahoo.com",
      phone1: "+91 9825007296",
      phone2: "+91 9825007296",
      whatsapp: "+919825007296",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.2635!2d72.6024!3d23.0791!",
    }).returning();
  }
  res.json(info);
});

router.patch("/cms/contact-info", async (req, res): Promise<void> => {
  const parsed = UpdateContactInfoBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const existing = await db.select().from(contactInfoTable).limit(1);
  let info;
  if (existing.length === 0) {
    [info] = await db.insert(contactInfoTable).values({
      address: parsed.data.address ?? "A-20 Raj Shopping Center, Ranip, Ahmedabad - 382480",
      email: parsed.data.email ?? "rkdpharma73@yahoo.com",
      ...parsed.data,
    }).returning();
  } else {
    [info] = await db.update(contactInfoTable).set(parsed.data).where(eq(contactInfoTable.id, existing[0].id)).returning();
  }
  res.json(info);
});

// Company stats
router.get("/cms/stats", async (_req, res): Promise<void> => {
  let [stats] = await db.select().from(companyStatsTable).limit(1);
  if (!stats) {
    [stats] = await db.insert(companyStatsTable).values({
      yearsInBusiness: 12,
      totalProducts: 200,
      brandsDealt: 25,
      citiesServed: 50,
      happyClients: 500,
    }).returning();
  }
  res.json(stats);
});

export default router;
