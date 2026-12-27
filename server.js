import express from "express"
import http from "node:http"
import { WebSocketServer, WebSocket } from "ws"


const app = express()

const server = http.createServer(app)

const wss = new WebSocketServer({server}) 


app.get("/", (req, res) => {
    res.send("Hello from the server")
})

wss.on("connection", (socket) => {

    console.log("New client connected")
    socket.send("Welcome to the server")

    console.log("Total clients:", wss.clients.size)


    // Unicasting
    socket.on("message", (data) => {

        const message = data.toString() 
        console.log("Received:", message) 
        socket.send(`Server received: ${message}`)
    })

    // Broadcasting
    socket.on("message", (data) => {

        const message = data.toString()
        console.log("Received: ", message)

        for(const client of wss.clients) {
            if(client !== socket && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        }
    })

    socket.on("close", () => {

        console.log("Client disconnected");
        console.log("Total clients:", wss.clients.size)
    })
})

server.listen(3000, () => {
    console.log("Server running on port 3000")
});