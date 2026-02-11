import { Router } from "express";
import { checkoutCart } from "../controllers/checkoutController";

const router = Router();

router.post("/", checkoutCart);

export default router;
