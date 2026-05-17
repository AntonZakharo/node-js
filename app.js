const http = require("http");
const { URLSearchParams } = require("url");

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://127.0.0.1");

  if (url) {
    response.statusCode = 200;
    response.statusMessage = "OK";
    response.header = "Content-Type: text/plain";

    const name = url.searchParams.get("hello");
    const users = url.searchParams.get("users");
    if (name) {
      response.write("Hello, " + name);
    } else if (users) {
      response.header = "Content-Type: application/json";
    } else if (name != null) {
      response.statusCode = 400;
      response.write("Enter a name");
    } else {
      if (url.searchParams.toString()) {
        response.statusCode = 500;
      } else {
        response.write("Hello, World!");
      }
    }

    response.end();
  }
});

server.listen(3003, () => {
  console.log("Сервер запущен по адресу http://127.0.0.1:3003");
});
