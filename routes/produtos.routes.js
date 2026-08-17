import { Router } from "express";
import db from "../config/db.js";

const produtosRoutes = Router();

produtosRoutes.get("/", async (req, res) => {
  try {
    const [produtos] = await db.query("SELECT * FROM produtos");

    res.json(
      produtos
    );

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erro ao buscar utilizadores"
    });
  }
});

produtosRoutes.get("/:id", async (req, res) => {
  try {
    const [produtos] = await db.query(
      "SELECT * FROM produtos WHERE id = ?",
      [req.params.id]
    );

    res.json({
      message: "Get user",
      data: produtos
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Erro ao buscar utilizador"
    });
  }
});

produtosRoutes.post("/", async (req, res) => {
  try {
    const { nome, preco } = req.body;

    const [result] = await db.query(
      "INSERT INTO produtos (nome, preco) VALUES (?, ?)",
      [nome, preco]
    );

    res.status(201).json({
      message: "Create user",
      data: {
        id: result.insertId,
        nome,
        preco
      }
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Erro ao criar utilizador"
    });
  }
});

produtosRoutes.put("/:id", async (req, res) => {
  try {
    const { nome, preco } = req.body;

    await db.query(
      "UPDATE produtos SET nome = ?, preco = ? WHERE id = ?",
      [nome, preco, req.params.id]
    );

    res.json({
      message: `Update user ${req.params.id}`,
      data: {
        nome,
        preco
      }
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Erro ao atualizar utilizador"
    });
  }
});

produtosRoutes.delete("/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM produtos WHERE id = ?",
      [req.params.id]
    );

    res.json({
      message: `Delete user ${req.params.id}`
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Erro ao apagar utilizador"
    });
  }
});

export default produtosRoutes;