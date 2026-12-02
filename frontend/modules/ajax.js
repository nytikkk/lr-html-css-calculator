// Класс для запросов к API через XMLHttpRequest (XHR).
// XHR отправляет запрос на сервер из браузера БЕЗ перезагрузки страницы.
// Все методы работают одинаково: отправили запрос и передали функцию
// callback(data, status). Её вызовут, когда придёт ответ:
//   data   — ответ сервера, уже превращённый из JSON-текста в объект
//            (или null, если тела нет — например, после DELETE — или это не JSON);
//   status — HTTP-код ответа (200, 201, 404...). Код 0 означает, что ответа
//            нет вообще: сервер выключен или браузер заблокировал запрос (CORS).
class Ajax {
    // GET — получить данные
    get(url, callback) {
        this._request('GET', url, null, callback);
    }

    // POST — создать (data — объект, который уйдёт на сервер)
    post(url, data, callback) {
        this._request('POST', url, data, callback);
    }

    // PATCH — изменить часть полей
    patch(url, data, callback) {
        this._request('PATCH', url, data, callback);
    }

    // DELETE — удалить
    delete(url, callback) {
        this._request('DELETE', url, null, callback);
    }

    // Общая часть всех запросов (приватный метод — его вызывают только методы выше)
    _request(method, url, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);

        // Если отправляем данные, сообщаем серверу, что это JSON
        if (data !== null) {
            xhr.setRequestHeader('Content-Type', 'application/json');
        }
        xhr.send(data !== null ? JSON.stringify(data) : null);

        // readyState 4 — запрос завершён (ответ получен или произошла ошибка)
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) {
                this._handleResponse(xhr, callback);
            }
        };
    }

    // Превращает текст ответа в объект и вызывает callback.
    // Разбор JSON вынесен в отдельный try, чтобы ошибка внутри самого callback
    // не принималась за ошибку разбора и callback не вызывался дважды.
    _handleResponse(xhr, callback) {
        let data = null;
        try {
            data = xhr.responseText ? JSON.parse(xhr.responseText) : null;
        } catch (e) {
            console.error('Ошибка разбора JSON:', e);
        }
        callback(data, xhr.status);
    }
}

export const ajax = new Ajax();
