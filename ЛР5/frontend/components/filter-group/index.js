export class FilterGroupComponent {
  constructor(parent) {
    this.parent = parent;
  }
  getHTML(categories, active) {
    const buttons = categories
      .map((cat) => `
          <button type="button" class="btn filter-btn ${cat === active ? 'active' : ''}" data-category="${cat}">${cat}</button>
        `)
      .join('');
    return `
      <div class="btn-group filter-group" role="group" aria-label="Фильтр по категориям">
        ${buttons}
      </div>
    `;
  }
  addListeners(onChange) {
    this.parent.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.parent.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        onChange(btn.dataset.category);
      });
    });
  }
  render(categories, active, onChange) {
    this.parent.innerHTML = this.getHTML(categories, active);
    this.addListeners(onChange);
  }
}
