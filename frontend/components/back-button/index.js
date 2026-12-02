export class BackButtonComponent {
  constructor(parent) {
    this.parent = parent;
  }
  getHTML() {
    return `<button id="back-to-gallery" class="btn-cta secondary back-to-gallery" type="button">← Назад к галерее</button>`;
  }
  addListeners(listener) {
    document.getElementById('back-to-gallery').addEventListener('click', listener);
  }
  render(listener) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());
    this.addListeners(listener);
  }
}
