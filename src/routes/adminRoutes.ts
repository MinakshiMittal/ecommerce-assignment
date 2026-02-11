import { Router } from "express";
import {
  generateCouponIfEligible,
  getAdminMetrics,
} from "../controllers/adminController";

const router = Router();

router.post("/generate-discount", generateCouponIfEligible);
router.get("/metrics", getAdminMetrics);

export default router;
