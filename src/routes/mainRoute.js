import { Router } from "express";

const mainRouter = Router();

mainRouter.get("/", (req, res) => {
  res.send("Bienvenido a la API de la Universidad");
});

export default mainRouter;