import { PhotoCardComponent } from '../../components/photo-card/index.js';
import { FilterGroupComponent } from '../../components/filter-group/index.js';
import { PhotoPage } from '../photo/index.js';
import { ajax } from '../../modules/ajax.js';
import { stockUrls } from '../../modules/stockUrls.js';

export class MainPage {
  constructor(parent) {
    this.parent = parent;
    this.activeCategory = 'Все'; // какая категория выбрана в фильтре сейчас
    this.items = [];             // карточки, которые прислал сервер
  }

  // Элемент-контейнер, куда рисуются карточки (появляется после render())
  get pageRoot() {
    return document.getElementById('gallery-grid');
  }

  // Список категорий теперь строится из полученных данных,
  // а не пишется в коде: какие категории пришли — такие и кнопки.
  get categories() {
    const found = this.items.map((item) => item.category).filter(Boolean);
    return ['Все', ...new Set(found)];
  }

  getHTML() {
    return `
      <div class="gallery-head">
        <h1 class="home-title">Галерея фотографий</h1>
        <p class="home-desc">Коллекция фотографий по категориям. Данные загружаются с сервера по API.</p>
      </div>
      <div id="filter-root"></div>
      <p id="gallery-state" class="state-message">Загрузка…</p>
      <div id="gallery-grid" class="gallery-grid"></div>
    `;
  }

  // Клик по карточке — открываем страницу этой фотографии (ей нужен только id)
  clickPhoto(e) {
    const photoPage = new PhotoPage(this.parent, e.currentTarget.dataset.id);
    photoPage.render();
  }

  // Сообщение над сеткой: «Загрузка…», ошибка или «ничего не найдено».
  // Пустой текст — сообщение скрывается.
  setState(text, isError = false) {
    const el = document.getElementById('gallery-state');
    el.textContent = text;
    el.className = isError ? 'state-message error' : 'state-message';
    el.hidden = !text;
  }

  // GET /stocks — запрос списка карточек у сервера
  getData() {
    ajax.get(stockUrls.getStocks(), (data, status) => {
      // Пока шёл запрос, страницу могли сменить — тогда ответ уже не нужен
      if (!this.gridEl.isConnected) return;

      if (status !== 200 || !Array.isArray(data)) {
        this.setState(
          'Не удалось загрузить карточки. Проверьте, что сервер запущен (npm run dev в папке с бэкендом).',
          true
        );
        return;
      }

      this.items = data;
      this.renderFilter();
      this.renderCards();
    });
  }

  // Кнопки-фильтры (Bootstrap btn-group из ЛР3). Если категорий нет — не показываем.
  renderFilter() {
    const filterRoot = document.getElementById('filter-root');
    filterRoot.innerHTML = '';

    if (this.categories.length > 1) {
      const filterGroup = new FilterGroupComponent(filterRoot);
      filterGroup.render(this.categories, this.activeCategory, this.changeCategory.bind(this));
    }
  }

  // Отрисовывает карточки, отфильтрованные по текущей активной категории
  renderCards() {
    this.pageRoot.innerHTML = '';
    const visible = this.items.filter(
      (item) => this.activeCategory === 'Все' || item.category === this.activeCategory
    );

    this.setState(visible.length === 0 ? 'Карточек не найдено' : '');

    visible.forEach((item) => {
      const card = new PhotoCardComponent(this.pageRoot);
      card.render(item, this.clickPhoto.bind(this));
    });
  }

  // Вызывается компонентом фильтра при выборе другой категории
  changeCategory(category) {
    this.activeCategory = category;
    this.renderCards();
  }

  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());
    this.gridEl = this.pageRoot; // запоминаем, чтобы позже понять, что страницу сменили
    this.getData();
  }
}
