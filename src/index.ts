import app from "./app";
import { seedProducts } from "./store/productStore";

const PORT = process.env.PORT || 3000;

seedProducts();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
