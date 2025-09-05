import http from "node:http";
import fs from "node:fs";

const server = http.createServer((req, res) => {
  fs.readFile("./mypages/index.html", (err, data) => {
    if (err) {
      console.log(err);
      res.end();
    }
    res.write(data);
    res.end();
  });
});

server.listen(8000);