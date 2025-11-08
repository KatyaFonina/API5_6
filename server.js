const { Server } = require('socket.io');
const http = require('http');
const fs = require('fs');
const path = require('path');


const server = http.createServer((req, res) => {
    if (req.url === '/sse' && req.method === 'GET') {
        console.log('🔗 Новое SSE подключение');
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
            'Access-Control-Allow-Origin': '*'
        });

        const intervalId = setInterval(() => {
            const messages = [
                "🎉 Новость: Запущена новая функция!",
                "📢 Обновление: я наконец разобралась",
                "🌟 Событие: я сдала БД",
                "💡 Интересно: Сегодня отличный день для кодинга!",

            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];

            const fullMessage = `${randomMessage} (${new Date().toLocaleTimeString()})`;
            res.write(`data: ${fullMessage}\n\n`);
        }, 5000);

        req.on('close', () => {
            clearInterval(intervalId);
            console.log('SSE соединение закрыто');
        });
        return;
    }


        const filePath = req.url === '/' ? 'index.html' : req.url;
        const ext = path.extname(filePath);
        let contentType = 'text/html';
        if (ext === '.js') contentType = 'text/javascript';


        fs.readFile(path.join(__dirname, 'public', filePath), (err, content) => {
            if (err) {
                res.writeHead(404);
                res.end('404 Not Found');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content);
            }
        });
    });

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});
const clients = new Map();

function sendUserList() {
    const users = Array.from(clients.values()).map(u => u.name);
    io.emit('userlist', users)
}

function broadcast(event, data, sender = null) {
    if (sender) {
        sender.broadcast.emit(event, data);
    } else {
        io.emit(event, data);
    }
}

function getOnlineNames() {
    return Array.from(clients.values()).map(u => u.name);
}

io.on('connection', (socket) => {

    console.log('Новое подключение:', socket.id);

    socket.on('join', (data) => {
        const name = data?.trim();
        if (!name) return;


        clients.set(socket, { name });

        const online = getOnlineNames().filter(n => n !== name);

        if (online.length === 0) {

            socket.emit('message', { type: 'system', text: 'Добро пожаловать. Вы первый в чате.' });
        } else {
            socket.emit('message', { type: 'system', text: `Добро пожаловать. В чате уже присутствуют: ${online.join(', ')}.` });
        }


        broadcast('message', { type: 'system', text: `${name} присоединился к чату.` }, socket);


        sendUserList();
    });

    socket.on('chat', (text) => {
        const user = clients.get(socket);
        if (user) {
            const fullMsg = `${user.name}: ${text}`;

            io.emit('message', { type: 'chat', text: fullMsg });
        }
    });


    socket.on('disconnect', () => {
        const user = clients.get(socket);
        if (user) {
            clients.delete(socket);

            broadcast('message', { type: 'system', text: `${user.name} нас покинул.` });
            sendUserList();
        }
        console.log('Пользователь отключился:', socket.id);
    });
});

server.listen(3001, () => console.log('Сервер запущен на http://localhost:3001'));