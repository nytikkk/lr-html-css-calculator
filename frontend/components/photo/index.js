import { escapeHtml, cssUrl } from '../../modules/safe.js';

// Компонент крупной карточки на странице отдельной фотографии.
export class PhotoComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML(data) {
    const background = data.src
      ? `background-image: ${cssUrl(data.src)}; background-size: cover; background-position: center;`
      : 'background: linear-gradient(135deg, #34343F, #121218);';
    const category = data.category
      ? `<span class="photo-category">${escapeHtml(data.category)}</span>`
      : '';

    return `
      <div class="photo-detail">
        <div class="photo-detail-image" style="${background}"></div>
        <div class="photo-detail-body">
          ${category}
          <h2 class="photo-detail-title">${escapeHtml(data.title)}</h2>
          <p class="photo-detail-text">${escapeHtml(data.text)}</p>
        </div>
      </div>
    `;
  }

  render(data) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
  }
}
