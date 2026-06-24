import http from "http"; // localhost -> ip address

//* creating http server
const server = http.createServer((req, res) => {
  //   console.log(req.headers);
  console.log(req.url);
  console.log(req.method); //GET , POST , PUT , PATCH , DELETE

  if (req.url === "/") {
    res.end("<h1>Home Page</h1>");
  } else if (req.url === "/users") {
    if (req.method === "GET") {
      res.end(`<h1> Get all users</h1>`);
    }
    if (req.method === "POST") {
      res.end("<h1>User Created</h1>");
    }
    if (req.method === "Put") {
      res.end("<h1>User Updated</h1>");
    }
    if (req.method === "DELETE") {
      res.end("<h1>User deleted</h1>");
    }
  } else if (req.url === "/products") {
    res.end(`<h1> Get all Products</h1>`);
  } else {
    res.end(`<h1>Can not ${req.method} on ${req.url}</h1>`);
  }
});

// ip -> 198.168.1.1:1112

//
server.listen(8080, "localhost", () => {
  // 127.0.0.1
  console.log(`Server is running at http://localhost:8080`);
  console.log("press ctrl+c to close the server");
});

//? express.js
