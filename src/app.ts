import express from "express";
import cors from "cors";

import cartRoutes from "./routes/cartRoutes";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Ecommerce Discount API running" });
});

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

export default app;
