import { Router } from "express";
import { db, productsTable, brandsTable, contactInquiriesTable, galleryTable, testimonialsTable, careersTable, activityLogTable } from "@workspace/db";
import { count, eq } from "drizzle-orm";

const router = Router();

router.get("/dashboard/stats", async (_req, res): Promise<void> => {
  const [
    productsResult,
    brandsResult,
    totalInquiriesResult,
    newInquiriesResult,
    galleryResult,
    testimonialsResult,
    careersResult,
  ] = await Promise.all([
    db.select({ count: count() }).from(productsTable),
    db.select({ count: count() }).from(brandsTable),
    db.select({ count: count() }).from(contactInquiriesTable),
    db.select({ count: count() }).from(contactInquiriesTable).where(eq(contactInquiriesTable.status, "new")),
    db.select({ count: count() }).from(galleryTable),
    db.select({ count: count() }).from(testimonialsTable),
    db.select({ count: count() }).from(careersTable),
  ]);

  res.json({
    totalProducts: Number(productsResult[0]?.count ?? 0),
    totalBrands: Number(brandsResult[0]?.count ?? 0),
    totalInquiries: Number(totalInquiriesResult[0]?.count ?? 0),
    newInquiries: Number(newInquiriesResult[0]?.count ?? 0),
    totalGalleryItems: Number(galleryResult[0]?.count ?? 0),
    totalTestimonials: Number(testimonialsResult[0]?.count ?? 0),
    totalCareers: Number(careersResult[0]?.count ?? 0),
  });
});

router.get("/dashboard/activity", async (_req, res): Promise<void> => {
  const activities = await db
    .select()
    .from(activityLogTable)
    .orderBy(activityLogTable.createdAt)
    .limit(20);
  res.json(activities);
});

export default router;
