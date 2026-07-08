const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.end(
      JSON.stringify({
        message: "Welcome to NodeJs Application",
      }),
    );
  } else if (req.url === "/health" && req.method === "GET") {
    res.end(
      JSON.stringify({
        message: "Health API",
      }),
    );
  }
});

server.listen(8081, () => {
  console.log("Server running 8081");
});
