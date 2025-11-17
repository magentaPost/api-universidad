import express from "express";
import morgan from "morgan";
import mainRouter from "./routes/mainRoute.js";
import userRouter from "./routes/usersRoute.js";
import subjectsRouter from "./routes/offerRoute.js";

const app = express();

// Middlewares
app.use(morgan("dev"));
app.use(express.json());

app.use("/",mainRouter)
app.use("/api", userRouter)
app.use("/api", subjectsRouter)

export default app;