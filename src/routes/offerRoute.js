import { Router } from "express";

const offerRouter = Router();

offerRouter.get("/offer", (req, res) => {
  res.send("Ofertas académicas disponibles");
});

export default offerRouter;