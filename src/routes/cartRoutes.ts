import { Router } from "express";
import { addToCart, getUserCart } from "../controllers/cartController";

const router = Router();

router.post("/add", addToCart);
router.get("/:userId", getUserCart);

export default router;
