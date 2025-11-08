function ServerSentEvents() {
    console.log('подключено')
    try {
        const eventSource = new EventSource('/sse');
        eventSource.onmessage = function (event) {
            console.log('Получена новость:', event.data);

            const divv = document.getElementById('new-messages');
            const p1 = document.createElement('p');
            p1.textContent = `📰 ${event.data}`;
            divv.appendChild(p1);

            if (divv.children.length > 10) {
                divv.removeChild(divv.firstChild);
            }
        }

        eventSource.onerror = function (event) {
            console.log('Ошибка SSE соединения');
        };
    }
    catch(error){
        console.log('💥 Ошибка при создании EventSource:', error);
    }
        
}


document.addEventListener('DOMContentLoaded', ServerSentEvents);