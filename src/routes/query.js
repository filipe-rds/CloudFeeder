import { Router } from "express";
import asyncHandler from "express-async-handler";
import { load, update, check } from "../services/apiService.js"

const router = Router();

// get lista de itens
router.get("/",  asyncHandler(async (req, res, next) => {
  const url = "https://jovemnerd.com.br/feed-nerdcast/"
  
  const exists = await check();

  var items;
  
  if (exists) {
    items = await load()
  } else {
    items = await update(url)
  }
  
  // Renderiza a página com os dados do RSS
    res.render("itens_list", {
    title: "Lista de Itens RSS",
    item_list: items
  });
}));


router.use((err, req, res, next) => {
  console.error("Erro capturado:", err.message);

  // Responde com status 500 por padrão
  res.status(err.status || 500).json({
    error: err.status ? 'Not Found' : 'Internal Server Error',
    message: err.message || 'Ocorreu um erro inesperado no servidor',
  });
});

export default router;
