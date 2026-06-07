import { Router } from "express";
import { db, galleryTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import {
  GetGalleryQueryParams,
  CreateGalleryItemBody,
  UpdateGalleryItemParams,
  UpdateGalleryItemBody,
  DeleteGalleryItemParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/gallery", async (req, res): Promise<void> => {
  const params = GetGalleryQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  let query = db.select().from(galleryTable).$dynamic();
  const conditions = [];

  if (params.data.album) {
    conditions.push(eq(galleryTable.album, params.data.album));
  }
  if (params.data.type) {
    conditions.push(eq(galleryTable.type, params.data.type));
  }

  const items = await db
    .select()
    .from(galleryTable)
    .where(conditions.length > 0 ? sql`${sql.join(conditions, sql` AND `)}` : undefined)
    .orderBy(galleryTable.displayOrder);

  res.json(items);
});

router.get("/gallery/albums", async (_req, res): Promise<void> => {
  const rows = await db
    .selectDistinct({ album: galleryTable.album })
    .from(galleryTable)
    .orderBy(galleryTable.album);
  res.json(rows.map(r => r.album));
});

router.post("/gallery", async (req, res): Promise<void> => {
  const parsed = CreateGalleryItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.insert(galleryTable).values(parsed.data).returning();
  res.status(201).json(item);
});

router.patch("/gallery/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateGalleryItemParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateGalleryItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.update(galleryTable).set(parsed.data).where(eq(galleryTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "Gallery item not found" });
    return;
  }
  res.json(item);
});

router.delete("/gallery/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteGalleryItemParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db.delete(galleryTable).where(eq(galleryTable.id, params.data.id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Gallery item not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
