import express from "express";
import http from 'http';
import { Server } from "socket.io";
import cors from 'cors';

const app = express();

app.use(cors({
    origin : '*'
}));

const server = http.createServer(app);

const io = new Server(server, {
    cors : {
        origin : '*'
    }
});

io.on('connection', (socket) => {
    console.log("Novo user conectado: ", socket.id);

    socket.on('disconnect', () => {
        console.log("Usuário desconectado: ", socket.id);
    });

    socket.on('send_message', (data) => {
        console.log("Nova mensagem: ", data);

        io.emit('receive_message', data);
    });


});

server.listen(3001, () => {
    console.log("Server rodando na porta 3001.");
});