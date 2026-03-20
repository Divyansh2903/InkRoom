import express from "express";
import authRouter from "./routes/auth";
import roomRouter from "./routes/rooms";

const app = express();
const PORT = 3000;

app.get("/health", (req, res) => {
  res.send(`Server is running at PORT- ${PORT}`);
});

//routes
app.use("/auth", authRouter);
app.use("/room", roomRouter);

app.listen(PORT, () => {
  console.log(`Server is running at PORT- ${PORT}`);
});
