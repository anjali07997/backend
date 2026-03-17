import { Router } from "express";
import Authentication from "../Middlewares/Authnetication";

class TransactionRoutes {
  public router: Router;

  constructor() {
    this.router = Router();
    this.post();
  }

  public post() {
  }

}

export default new TransactionRoutes().router;
