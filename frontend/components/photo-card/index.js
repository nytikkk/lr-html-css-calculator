import { escapeHtml, cssUrl } from '../../modules/safe.js';

// Компонент одной карточки фотографии в сетке галереи.
// Данные (data) теперь приходят с сервера: id, src, title, text и (если есть) category.
export class PhotoCardComponent {
  constructor(parent) {
    this.parent = parent;
  }

  // Если у карточки есть src (путь к картинке) — показываем фотографию.
  // Нет src — запасной вариант: тёмный градиент, чтобы карточка не была пустой.
  getHTML(data) {
    const id = Number(data.id);
    const background = data.src
      ? `background-image: ${cssUrl(data.src)}; background-size: cover; background-position: center;`
      : 'background: linear-gradient(135deg, #34343F, #121218);';
    const category = data.category
      ? `<span class="photo-category">${escapeHtml(data.category)}</span>`
      : '';

    return `
      <div class="photo-card" id="photo-card-${id}" data-id="${id}">
        <div class="photo-thumb" style="${background}"></div>
        <div class="photo-card-body">
          ${category}
          <h3 class="photo-title">${escapeHtml(data.title)}</h3>
        </div>
      </div>
    `;
  }

  // Подписываемся на клик по карточке, чтобы открыть страницу фотографии
  addListeners(data, listener) {
    document
      .getElementById(`photo-card-${Number(data.id)}`)
      .addEventListener('click', listener);
  }

  render(data, listener) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
    this.addListeners(data, listener);
  }
}
