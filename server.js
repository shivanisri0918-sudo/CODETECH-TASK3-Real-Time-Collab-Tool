const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

let userCount = 0;

io.on('connection', (socket) => {
    userCount++;
    io.emit('user-count', userCount);
    
    console.log('A user connected');

    socket.on('text-change', (data) => {
        io.emit('update-text', data);
    });

    socket.on('disconnect', () => {
        userCount--;
        io.emit('user-count', userCount);
        console.log('A user disconnected');
    });
});

server.listen(3000, () => {
    console.log('Server started on port 3000');
});