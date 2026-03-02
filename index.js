
const http = require("http");
 http.createServer((req, res) => {
res.writeHead(200, {"Content-Type": "application/json"});
res.write(JSON.stringify({message: "Hello Kritika you are doing great and you will achieve your goals"}));
res.end();
}).listen(3000, () => {
console.log("Server running on port 3000");
});


