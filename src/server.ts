import "dotenv/config";
import express, { Application, Response, Request } from "express";

import errorHandler from "./middlewares/errorHandling";
import router from "./index.routes";
import morgan from "morgan";
import cors from "cors";

const PORT = process.env.PORT || 4000;
const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("combined"));

app.use("/", router);

app.get("/", (_, res: Response) => {
  res.send("Moko Fintrack backend response success");
});

app.use((req: Request) => {
  throw {
    message: `[${req.method}] ${req.url} tidak ditemukan`,
    name: "RouteNotFound",
  };
});

app.use(errorHandler);

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on port ${PORT}`);
});
