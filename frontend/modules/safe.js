// Защита при выводе данных, пришедших с сервера, на страницу.
// Раньше данные были написаны в коде, и им можно было верить. Теперь они
// приходят по сети и могут быть изменены через форму или Postman, поэтому
// перед вставкой в HTML их нужно «обезвредить».

// escapeHtml — заменяет служебные символы (< > & " ') на безопасные коды,
// чтобы текст вроде <b>Привет</b> показывался как текст, а не как разметка.
export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// cssUrl — готовит путь к картинке для CSS: url('...').
// encodeURI заодно превращает русские буквы и пробелы в безопасный вид.
export function cssUrl(path) {
    const safe = encodeURI(String(path))
        .replace(/'/g, '%27')
        .replace(/\(/g, '%28')
        .replace(/\)/g, '%29');
    return `url('${safe}')`;
}
