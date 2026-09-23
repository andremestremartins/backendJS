import express from "express";
import produtosRoutes from "./routes/produtos.routes.js";
import cors from "cors";

const app = express(); 

app.use(cors());
app.use(express.json());
 


app.use("/api/produtos", produtosRoutes);


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});