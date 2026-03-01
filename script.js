// Получаем ссылку на блок, в котором будем отображать результаты запросов
const resultDiv = document.getElementById("result");

// Функция 1: Получение всех постов (GET-запрос)
// Загружает список постов с сервера и отображает первые 10
async function getAllPosts() {
    // Показываем индикатор загрузки пока идёт запрос
    resultDiv.innerHTML =
        '<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>';

    try {
        // Отправляем GET-запрос к публичному тестовому API
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        // Если ответ не успешный, бросаем ошибку с кодом статуса
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Разбираем тело ответа как JSON-массив постов
        const posts = await res.json();

        // Формируем заголовок с общим количеством полученных постов
        let html = `<h3 class="text-xl font-bold mb-4">Получено ${posts.length} постов (показываем первые 10)</h3>`;

        // Перебираем только первые 10 постов из массива
        posts.slice(0, 10).forEach((post) => {
            // Для каждого поста строим HTML-карточку
            html += `
        <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
          <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
          <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
          <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
            userId: ${post.userId} &bull; postId: ${post.id}
          </div>
        </div>
      `;
        });

        // Вставляем сформированный HTML в блок результата
        resultDiv.innerHTML = html;

    } catch (err) {
        // В случае ошибки отображаем её сообщение
        resultDiv.innerHTML = `
      <p class="text-red-600 font-medium">Ошибка: ${err.message}</p>
      <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
    `;
        // Также выводим ошибку в консоль для отладки
        console.error(err);
    }
}

// Функция 2: Получение одного поста №5 (GET-запрос с id)
// Запрашивает конкретный пост по его идентификатору
async function getPost5() {
    // Показываем индикатор загрузки
    resultDiv.innerHTML =
        '<p class="text-center text-gray-500 animate-pulse">Загрузка поста №5...</p>';

    try {
        // Отправляем GET-запрос к конкретному ресурсу посту с id=5
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/5");

        // Проверяем успешность ответа
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Парсим ответ в JavaScript-объект
        const post = await res.json();

        // Строим HTML-карточку для отображения поста
        resultDiv.innerHTML = `
      <h3 class="text-xl font-bold mb-4">Пост №5</h3>
      <div class="p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
        <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
        <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
        <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
          userId: ${post.userId} &bull; postId: ${post.id}
        </div>
      </div>
    `;

    } catch (err) {
        // Отображаем ошибку пользователю
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

// Функция 3: Создание нового поста (POST-запрос)
// Читает данные из полей формы и отправляет их на сервер
async function createPost() {
    // Получаем элементы формы по их id
    const titleEl = document.getElementById("title");
    const bodyEl  = document.getElementById("body");

    // Считываем значения полей, при пустом используем значения по умолчанию
    const title = titleEl.value.trim() || "Тестовый заголовок";
    const body  = bodyEl.value.trim()  || "Тестовый текст поста";

    // Показываем индикатор отправки
    resultDiv.innerHTML =
        '<p class="text-center text-gray-500 animate-pulse">Отправка POST-запроса...</p>';

    try {
        // Отправляем POST-запрос с JSON-телом
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",                              // метод запроса
            headers: { "Content-Type": "application/json" }, // указываем тип содержимого
            body: JSON.stringify({ title, body, userId: 777 }), // сериализуем объект в JSON
        });

        // Разбираем ответ сервера (у jsonplaceholder возвращается созданный объект)
        const data = await res.json();

        // Отображаем информацию об успешно созданном посте
        resultDiv.innerHTML = `
      <h3 class="text-xl font-bold mb-4 text-green-600">POST-запрос успешен!</h3>
      <div class="p-5 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20">
        <p><strong>Статус:</strong> ${res.status} ${res.ok ? "(OK)" : ""}</p>
        <p><strong>Новый id (симуляция):</strong> ${data.id}</p>
        <p><strong>Заголовок:</strong> ${data.title}</p>
        <p class="mt-3 text-sm text-gray-500">Тело: ${data.body.substring(0, 120)}${data.body.length > 120 ? "..." : ""}</p>
      </div>
    `;

    } catch (err) {
        // Отображаем ошибку создания поста
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка при создании поста: ${err.message}</p>`;
        console.error(err);
    }
}
