const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const stocksRouter = require('./routes/stocks');
const stocksService = require('./services/stocksService');

const app = express();
const PORT = process.env.PORT || 3007;

// Определяем путь к файлу данных и сообщаем его сервису
const DATA_FILE_PATH = path.join(__dirname, 'data/stocks.json');
stocksService.init(DATA_FILE_PATH);

// ---------------------------------------------------------------
// Middleware — функции, через которые по очереди проходит КАЖДЫЙ
// запрос. Порядок подключения важен!
// ---------------------------------------------------------------

// Доп. задание ЛР4, часть 1 — helmet: защитные HTTP-заголовки и скрытие
// X-Powered-By. Политика CSP (Content-Security-Policy) отключена: по
// умолчанию она запрещает встроенные скрипты (у нас так сделан переключатель
// темы), а в Safari на localhost ломает загрузку файлов.
app.use(helmet({ contentSecurityPolicy: false }));

// Доп. задание ЛР4, часть 2 — CORS: разрешаем страницам с других адресов
// обращаться к API. 5500 — Live Server, 5173 — Vite (npm run dev),
// 4173 — Vite (npm run preview). Если сайт открыт прямо с этого сервера
// (localhost:3007), CORS вообще не нужен — адрес тот же.
app.use(cors({
    origin: [
        'http://127.0.0.1:5500', 'http://localhost:5500',
        'http://127.0.0.1:5173', 'http://localhost:5173',
        'http://127.0.0.1:4173', 'http://localhost:4173'
    ],
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));

// ЛР6, часть 2 — раздаём клиентскую часть как статические файлы.
// Папка public — это сборка фронтенда (npm run build в проекте лаба3),
// которую нужно скопировать в корень этого проекта.
app.use(express.static(path.join(__dirname, '..', 'public')));

// Фотографии из галереи лежат в папке images рядом с package.json.
// Адрес в данных (images/горы.jpg) превращается в /images/горы.jpg
app.use('/images', express.static(path.join(__dirname, '..', 'images')));

// 1. Встроенный middleware для чтения JSON из тела запроса
app.use(express.json());

// 2. Логирующий middleware: пишет в консоль время, метод и адрес запроса
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // Обязательно вызываем next(), иначе запрос зависнет
});

// 3. Подключение маршрутов: всё, что начинается с /stocks,
//    передаётся роутеру из routes/stocks.js
app.use('/stocks', stocksRouter);

// 4. Глобальная обработка 404 — сюда попадает всё, что не совпало
//    ни с одним маршрутом выше
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

// 5. Обработчик ошибок — всегда последним. Отличается от обычных
//    middleware тем, что у него ЧЕТЫРЕ аргумента (err, req, res, next).
app.use((err, req, res, next) => {
    // Если клиент прислал сломанный JSON — это его ошибка (400),
    // а не наша (500)
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
    }

    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// 6. Запуск сервера. Если порт уже занят (например, сервер уже
//    запущен в другом окне терминала), выводим понятное сообщение.
app.listen(PORT, (err) => {
    if (err) {
        console.error(`Не удалось запустить сервер на порту ${PORT}:`, err.message);
        process.exit(1);
    }
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});
