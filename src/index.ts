import { Server } from "./server";
import startCrons from "./services/CronJob";

const server: any = require("http").Server(new Server().app);
let port = process.env.PORT || 7023;
server.listen(port, () => {
  console.log(`server is listening at port ${port}`);
  startCrons();
});
