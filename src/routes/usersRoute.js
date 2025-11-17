import { Router } from "express";

const userRouter = Router();

userRouter.get("/users", (req, res) => {
  res.send("Todos los usuarios");
});

export default userRouter;