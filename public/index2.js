

let socket;
let username = null;

const messagesDiv = document.getElementById('messages');
const input = document.getElementById('input');
const sendBtn = document.getElementById('send');
const usersList = document.getElementById('users-list');

function connect() {
    socket = io('http://localhost:3001');

    do {
        username = prompt('Введите ваше имя:');
    } while (!username || username.trim() == '');

    username = username.trim();

    obrabotkaEvent();

    socket.emit('join', username)
    
}


function obrabotkaEvent() {
    socket.on('connect', function () {
        console.log('Подключено к серверу');
    });

    socket.on('connect_error', function (error) {
        console.error('Ошибка подключения:', error);
        alert('Ошибка подключения к серверу');
    });

    socket.on('join_success', function (data) {
        console.log('Успешно вошли как:', data.username);
    });
    socket.on('join_error', function (error) {
        alert('Ошибка: ' + error.message);
        connect();
    });

    socket.on('userlist', (users) => {
        usersList.innerHTML = '';
        users.forEach(name => {
            const li = document.createElement('li');
            li.textContent = name;

            usersList.appendChild(li);
        });
    });


    
    socket.on('message', (msg) => {  
        const p = document.createElement('p');

        if (msg.type === 'system') {
            p.style.color = 'gray';
        } else if (msg.type === 'chat') {
            p.style.color = 'black';
        }

        p.textContent = msg.text;
        messagesDiv.appendChild(p);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    });

    
    socket.on('disconnect', function (reason) {
        console.log('Отключено. Причина:', reason);
    });
}

function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    socket.emit('chat', text );
    input.value = '';
}

if (sendBtn && input) {
    sendBtn.onclick = sendMessage;
    input.onkeypress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };
}
connect();