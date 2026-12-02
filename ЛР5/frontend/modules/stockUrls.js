// Адреса API (бэкенд из ЛР4). Все адреса собраны в одном месте: если сервер
// переедет на другой адрес или порт, поменять придётся только baseUrl.
class StockUrls {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
    }

    // GET /stocks — список всех карточек
    getStocks() {
        return `${this.baseUrl}/stocks`;
    }

    // GET /stocks/:id — одна карточка
    getStockById(id) {
        return `${this.baseUrl}/stocks/${id}`;
    }

    // POST /stocks — создание карточки
    createStock() {
        return `${this.baseUrl}/stocks`;
    }

    // DELETE /stocks/:id — удаление карточки
    removeStockById(id) {
        return `${this.baseUrl}/stocks/${id}`;
    }

    // PATCH /stocks/:id — частичное обновление карточки
    updateStockById(id) {
        return `${this.baseUrl}/stocks/${id}`;
    }
}

export const stockUrls = new StockUrls();
