const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Welcome to our home page");
    return;
  }
  // res.write('Welcome to our home page');
  // res.end()
  if (req.url === "/about") {
    res.end("Here is our about page");
    return;
  }
  res.end(`
        <h1>Opps!/h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">Back Home</a>
        `);
  return;
});

// open localhost:5000 to see the result
server.listen(5000); // port
