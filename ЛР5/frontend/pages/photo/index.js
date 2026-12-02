import { PhotoComponent } from '../../components/photo/index.js';
import { BackButtonComponent } from '../../components/back-button/index.js';
import { EditFormComponent } from '../../components/edit-form/index.js';
import { MainPage } from '../main/index.js';
import { ajax } from '../../modules/ajax.js';
import { stockUrls } from '../../modules/stockUrls.js';

export class PhotoPage {
  // Странице нужен только id. Сами данные она запрашивает у API,
  // а не получает от главной страницы, как было в ЛР3.
  constructor(parent, id) {
    this.parent = parent;
    this.id = id;
    this.form = null;
  }

  get backSlot() {
    return document.getElementById('back-slot');
  }

  get cardSlot() {
    return document.getElementById('photo-slot');
  }

  get formSlot() {
    return document.getElementById('edit-slot');
  }

  // true, пока эта страница ещё на экране. Если за время запроса пользователь
  // ушёл назад, запоздавший ответ не должен ничего рисовать.
  get isAlive() {
    return Boolean(this.rootEl && this.rootEl.isConnected);
  }

  getHTML() {
    return `
      <div id="photo-page" class="photo-page">
        <div id="back-slot"></div>
        <div id="photo-slot"><p class="state-message">Загрузка…</p></div>
        <div id="edit-slot"></div>
      </div>
    `;
  }

  // Клик по кнопке «Назад» — возвращаемся на главную страницу галереи
  clickBack() {
    const mainPage = new MainPage(this.parent);
    mainPage.render();
  }

  // GET /stocks/:id — запрос одной карточки
  getData() {
    ajax.get(stockUrls.getStockById(this.id), (data, status) => {
      if (!this.isAlive) return;

      if (status === 200 && data) {
        this.renderData(data);
      } else if (status === 404) {
        this.renderMessage('Карточка не найдена. Возможно, её уже удалили.');
      } else {
        this.renderMessage('Не удалось загрузить карточку. Проверьте, что сервер запущен (npm run dev в папке с бэкендом).');
      }
    });
  }

  renderMessage(text) {
    this.cardSlot.innerHTML = `<p class="state-message error">${text}</p>`;
  }

  // Рисует (или перерисовывает) крупную карточку
  renderCard(item) {
    this.cardSlot.innerHTML = '';
    const photo = new PhotoComponent(this.cardSlot);
    photo.render(item);
  }

  // Карточка пришла с сервера: показываем её и форму редактирования
  renderData(item) {
    this.renderCard(item);

    this.form = new EditFormComponent(this.formSlot);
    this.form.render(item, this.saveChanges.bind(this));
  }

  // PATCH /stocks/:id — отправляем на сервер только изменённые поля
  saveChanges(changes) {
    this.form.setBusy(true);
    this.form.setStatus('info', 'Сохраняю…');

    ajax.patch(stockUrls.updateStockById(this.id), changes, (data, status) => {
      if (!this.isAlive) return;

      this.form.setBusy(false);

      if (status === 200 && data) {
        // Сервер вернул карточку целиком, уже с изменениями — показываем её
        this.renderCard(data);
        this.form.setItem(data);
        this.form.setStatus('success', 'Карточка обновлена');
      } else if (status === 404) {
        this.form.setStatus('error', 'Карточка не найдена — возможно, её уже удалили');
      } else if (status === 0) {
        this.form.setStatus('error', 'Нет связи с сервером. Проверьте, что он запущен');
      } else {
        this.form.setStatus('error', `Ошибка сервера (${status})`);
      }
    });
  }

  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());
    this.rootEl = document.getElementById('photo-page');

    const backButton = new BackButtonComponent(this.backSlot);
    backButton.render(this.clickBack.bind(this));

    this.getData();
  }
}
