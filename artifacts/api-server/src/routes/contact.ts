import { Router } from "express";
import { db, contactInquiriesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  SubmitContactBody,
  GetInquiriesQueryParams,
  UpdateInquiryParams,
  UpdateInquiryBody,
} from "@workspace/api-zod";

const router = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [inquiry] = await db.insert(contactInquiriesTable).values({
    ...parsed.data,
    status: "new",
  }).returning();
  res.status(201).json(inquiry);
});

router.get("/contact/inquiries", async (req, res): Promise<void> => {
  const params = GetInquiriesQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const { page = 1, limit = 20 } = params.data;
  const offset = (page - 1) * limit;
  const inquiries = await db
    .select()
    .from(contactInquiriesTable)
    .orderBy(contactInquiriesTable.createdAt)
    .limit(limit)
    .offset(offset);
  res.json(inquiries);
});

router.patch("/contact/inquiries/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateInquiryParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [inquiry] = await db
    .update(contactInquiriesTable)
    .set(parsed.data)
    .where(eq(contactInquiriesTable.id, params.data.id))
    .returning();
  if (!inquiry) {
    res.status(404).json({ error: "Inquiry not found" });
    return;
  }
  res.json(inquiry);
});

export default router;
