const fakeAPI = {
    "users": [
        { "id": 1, "name": "Фонина Екатерина", "email": "Katya@gmail.com" },
        { "id": 2, "name": "Фонина Анна", "email": "Anna@gmail.com" },
        { "id": 3, "name": "Фонина Татьяна", "email": "Tanya@gmail.com" }

    ],
    "posts": [
        { "id": 1, "title": "FOF", "body": "📍Москва Со мной можно:  Устроить креативную личную фотосессию, 📷Отпраздновать день рождения/девичник 🎂, Организовать съемки для брендов 💎" },
        { "id": 2, "title": "Fonin.Art", "body": "🎨 Уникальная школа рисования,🧠 Правополушарная техника,📍Арт-встречи в Москве | Уроки Онлайн,👩‍🏫 Тёплый подход и профи-преподы" }

    ],
    "products": [
        { "id": 1, "NameProduct": "photo", "price": 1700 },
        { "id": 2, "NameProduct": "Art", "price": 1500 }

    ]
};

let flag = null;

async function loadUser() {
    try {
        let div1 = document.getElementById("output");

        const response = await fetch('https://cors-anywhere.herokuapp.com/https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const users = await response.json();
        if (flag == null) {
            const usersHTML = users.map(user => `
                <div>
                    <h3>${user.name}</h3>
                    <p>📧 ${user.email}</p>
                    <small>API данные</small>
                </div>
            `).join('');

            div1.innerHTML = `
                <h2>👥 Пользователи:</h2>
                ${usersHTML}`;
            flag = 'users'
        }
        else {
            div1.innerHTML = '';
            flag = null;

        }

    }
    catch (error) {
        console.error('API недоступен, использую локальные данные');
        loadUserFromLocalData();
    }


}
function loadUserFromLocalData() {
    let div1 = document.getElementById("output");

    if (flag == null) {
        const usersHTML = fakeAPI.users.map(user => `
                <div >
                    <h3>${user.name}</h3>
                    <p>📧 ${user.email}</p>
                    <small>ID: ${user.id}</small>
                </div>
            `).join('');

        div1.innerHTML = `
                <h2>👥 Пользователи:</h2>
                ${usersHTML}`;
        flag = 'users'
    }
    else {
        div1.innerHTML = '';
        flag = null;

    }
}

let flag2 = null;

async function loadPosts() {
    try {
        let div1 = document.getElementById("output");


        const response = await fetch('https://cors-anywhere.herokuapp.com/https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const posts = await response.json();

        if (flag2 == null) {

            const postsHTML = posts.map(post => `
                        <div>
                            <h3>${post.title}</h3>
                            <p>📝 ${post.body}</p>
                            <small>API данные • ID: ${post.id}</small>
                        </div>
                    `).join('');

            div1.innerHTML = `<h2>📚 Посты (из API):</h2>${postsHTML}`;
            flag2 = 'posts'
        }
        else {
            div1.innerHTML = '';
            flag2 = null;
        }
    }
    catch (error) {
        console.error('API постов недоступен, использую локальные данные');
        loadPostsFromLocalData();
    }
}

function loadPostsFromLocalData() {
    try {
        let div1 = document.getElementById("output");

        if (flag2 == null) {
            const postsHTML = fakeAPI.posts.map(post => `
                        <div>
                            <h3>${post.title}</h3>
                            <p>📝 ${post.body}</p>
                            <small>ID: ${post.id}</small>
                        </div>
                    `).join('');

            div1.innerHTML = `<h2>📚 Посты:</h2>${postsHTML}`;
            flag2 = 'posts'
        }
        else {
            div1.innerHTML = '';
            flag2 = null;
        }
    } catch (error) {
        console.error('Ошибка в loadPostsFromLocalData:', error);
        document.getElementById("output").innerHTML = '<p style="color: red;">Ошибка загрузки постов</p>';
    }
}

let flag3 = null;

async function loadProducts() {
    try {
        let div1 = document.getElementById("output");


        const response = await fetch('https://cors-anywhere.herokuapp.com/https://jsonplaceholder.typicode.com/products')
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const products = await response.json();

        if (flag3 == null) {

            const productsHTML = products.map(product => `
                        <div>
                            <h3>${product.title}</h3>
                            <p>💰 $${product.price}</p>
                            <p>⭐ ${product.rating.rate} (${product.rating.count} оценок)</p>
                            <small>API данные • ID: ${product.id}</small>
                        </div>
                    `).join('');

            div1.innerHTML = `<h2>🛍️ Продукты (из API):</h2>${productsHTML}`;
            flag3 = 'products'
        }
        else {
            div1.innerHTML = '';
            flag3 = null;
        }
    }
    catch (error) {
        console.error('API продуктов недоступен, использую локальные данные');
        loadProductsFromLocalData();
    }
}

function loadProductsFromLocalData() {
    try {
        let div1 = document.getElementById("output");

        if (flag3 == null) {
            const productsHTML = fakeAPI.products.map(product => `
                        <div>
                            <h3>${product.NameProduct}</h3>
                            <p>💰 ${product.price} руб.</p>
                            <small>ID: ${product.id}</small>
                        </div>
                    `).join('');

            div1.innerHTML = `<h2>🛍️ Продукты:</h2>${productsHTML}`;
            flag3 = 'products'
        }
        else {
            div1.innerHTML = '';
            flag3 = null;
        }
    } catch (error) {
        console.error('Ошибка в loadProductsFromLocalData:', error);
        document.getElementById("output").innerHTML = '<p style="color: red;">Ошибка загрузки продуктов</p>';
    }
}