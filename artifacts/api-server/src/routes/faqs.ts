import { Router } from "express";
import { db, faqsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateFaqBody,
  UpdateFaqParams,
  UpdateFaqBody,
  DeleteFaqParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/faqs", async (_req, res): Promise<void> => {
  const faqs = await db.select().from(faqsTable).orderBy(faqsTable.displayOrder);
  res.json(faqs);
});

router.post("/faqs", async (req, res): Promise<void> => {
  const parsed = CreateFaqBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.insert(faqsTable).values(parsed.data).returning();
  res.status(201).json(item);
});

router.patch("/faqs/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateFaqParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateFaqBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.update(faqsTable).set(parsed.data).where(eq(faqsTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "FAQ not found" });
    return;
  }
  res.json(item);
});

router.delete("/faqs/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteFaqParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db.delete(faqsTable).where(eq(faqsTable.id, params.data.id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "FAQ not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
