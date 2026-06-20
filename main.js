// This route is set up to receive an ID and a SECRET from the URL
import express from "express";
import dotenv from "dotenv";
import helmet from "helmet"
import { getProduct } from "./products.js"


dotenv.config()

const {PORT,SECRET_KEY} = process.env
const app = express()

app.use(helmet()) 
app.get("/product/:id/:userSecret", async (req, res) => {
  try {
    // req.params is a special object that holds the URL data
    const { id, userSecret } = req.params;
    const product = await getProduct(id)

    if(userSecret === SECRET_KEY) {
      res.send(`Access Done: ${product.name} is yours for ${product.discountPrice}`)
    } else {
      res.send(`Access Denied: ${product.name} is yours for ${product.price}`)
    }
  } catch (error) {
    res.status(404).send("Error: Product not found.");
  }
});

app.listen(PORT, () => console.log(`🚀 Vault Server running on port ${PORT}`));
