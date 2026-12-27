import express from "express"
import http from "node:http"
import { WebSocketServer } from "ws"


const app = express()

const server = http.createServer(app)

const wss = new WebSocketServer({server}) 


app.get("/", (req, res) => {
    res.send("Hello from the server")
})

wss.on("connection", (socket) => {
    console.log("New client connected")

    socket.on("message", (data) => {
        console.log("Received:", data.toString())
    })
})

server.listen(3000, () => {
    console.log("Server running on port 3000")
});