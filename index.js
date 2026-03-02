
const http = require("http");
 http.createServer((req, res) => {
res.writeHead(200, {"Content-Type": "application/json"});
res.write(JSON.stringify({"name: John Doe, age: 30, city: New York"}));

res.end();
}).listen(3000, () => {
console.log("Server running on port 3000");
});


