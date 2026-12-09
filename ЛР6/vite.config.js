// Настройки Vite — инструмента, который собирает проект в готовые файлы для сервера.
import { resolve } from 'path';

export default {
    // Отключаем стандартную папку «public» как источник статики:
    // у нас папка public — это РЕЗУЛЬТАТ сборки (куда складывается готовый сайт)
    publicDir: false,

    build: {
        outDir: './public',   // куда Vite кладёт готовую сборку
        emptyOutDir: true,    // перед каждой сборкой папка очищается

        rollupOptions: {
            // На нашем сайте несколько страниц. Без этого списка Vite собрал бы
            // только index.html, и калькулятор с галереей не попали бы в сборку.
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                calculator: resolve(import.meta.dirname, 'calculator.html'),
                gallery: resolve(import.meta.dirname, 'gallery.html'),
            },
        },
    },
};
