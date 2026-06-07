import { Router } from "express";
import { db, careersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateCareerBody,
  UpdateCareerParams,
  UpdateCareerBody,
  DeleteCareerParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/careers", async (_req, res): Promise<void> => {
  const careers = await db.select().from(careersTable).orderBy(careersTable.id);
  res.json(careers);
});

router.post("/careers", async (req, res): Promise<void> => {
  const parsed = CreateCareerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.insert(careersTable).values(parsed.data).returning();
  res.status(201).json(item);
});

router.patch("/careers/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateCareerParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateCareerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [item] = await db.update(careersTable).set(parsed.data).where(eq(careersTable.id, params.data.id)).returning();
  if (!item) {
    res.status(404).json({ error: "Career not found" });
    return;
  }
  res.json(item);
});

router.delete("/careers/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteCareerParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db.delete(careersTable).where(eq(careersTable.id, params.data.id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Career not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
