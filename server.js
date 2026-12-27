import express from "express"
import http from "node:http"


const app = express()
const server = http.createServer(app)


app.get("/", (req, res) => {
    res.send("Hello from the server")
})

server.listen(3000, () => {
    console.log("Server running on port 3000")
});