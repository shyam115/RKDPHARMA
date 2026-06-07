import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import productsRouter from "./products";
import brandsRouter from "./brands";
import galleryRouter from "./gallery";
import contactRouter from "./contact";
import cmsRouter from "./cms";
import testimonialsRouter from "./testimonials";
import faqsRouter from "./faqs";
import careersRouter from "./careers";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(productsRouter);
router.use(brandsRouter);
router.use(galleryRouter);
router.use(contactRouter);
router.use(cmsRouter);
router.use(testimonialsRouter);
router.use(faqsRouter);
router.use(careersRouter);
router.use(dashboardRouter);

export default router;
