import express from "express";
import { Request, Response } from "express";
const app = express();
const PORT = 8080;

app.use(express.static("."));
app.use("/app", express.static("./src/app"));
const handlerReadiness = (req: Request, res: Response): void => {
  res.set('Content-Type', 'text/plain; charset=utf-8');
  res.send('OK');
}
app.get("/healthz", handlerReadiness);
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});