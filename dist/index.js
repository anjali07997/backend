"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = require("./server");
const CronJob_1 = require("./services/CronJob");
const server = require("http").Server(new server_1.Server().app);
let port = process.env.PORT || 7023;
server.listen(port, () => {
    console.log(`server is listening at port ${port}`);
    (0, CronJob_1.default)();
});
