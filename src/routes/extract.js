import { Router } from "express";
import { update } from "../services/apiService.js"
import asyncHandler from "express-async-handler";

const router = Router();

router.get("/",  asyncHandler(async (req, res, next) => {

  try {
    var { url } = req.query;
    
    if (!url) {
      url = "https://jovemnerd.com.br/feed-nerdcast/`"
    }

    const feedItems = await update(url)

    res.status(200).json({
      status: 'success',
      results: feedItems.length,
      message: 'JSON enviado para o bucket',
      data: feedItems

    });
  } catch (error) {
    next(error);
  }

}));

export default router;
