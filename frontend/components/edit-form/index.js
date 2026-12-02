import { escapeHtml } from '../../modules/safe.js';

// Компонент формы редактирования карточки (задание варианта 3).
// Форма сама проверяет поля и считает, что именно изменилось, а отправку
// запроса на сервер доверяет странице (PhotoPage): она вызывается через onSave.
export class EditFormComponent {
  constructor(parent) {
    this.parent = parent;
    this.item = null;   // последние значения карточки, которые знает сервер
    this.onSave = null; // функция страницы, которой форма отдаёт изменённые поля
  }

  getHTML(item) {
    return `
      <form class="edit-form" id="edit-form" novalidate>
        <h3 class="edit-title">Редактировать карточку</h3>

        <label class="field-label" for="edit-title">Название</label>
        <input class="field-input" id="edit-title" type="text" maxlength="100" value="${escapeHtml(item.title)}">

        <label class="field-label" for="edit-text">Описание</label>
        <textarea class="field-input" id="edit-text" rows="4">${escapeHtml(item.text)}</textarea>

        <label class="field-label" for="edit-category">Категория</label>
        <input class="field-input" id="edit-category" type="text" maxlength="40" value="${escapeHtml(item.category || '')}">

        <button class="btn-cta primary edit-save" id="edit-save" type="submit">Сохранить</button>
        <p class="edit-status" id="edit-status" role="status"></p>
      </form>
    `;
  }

  // Читает поля формы и сравнивает с тем, что сейчас на сервере.
  // В changes попадают ТОЛЬКО изменённые поля — в этом и смысл PATCH.
  collectChanges() {
    const values = {
      title: document.getElementById('edit-title').value.trim(),
      text: document.getElementById('edit-text').value.trim(),
      category: document.getElementById('edit-category').value.trim(),
    };

    const changes = {};
    Object.keys(values).forEach((key) => {
      if (values[key] !== (this.item[key] ?? '')) {
        changes[key] = values[key];
      }
    });

    return { values, changes };
  }

  // Нажатие «Сохранить»
  handleSubmit(event) {
    event.preventDefault(); // не даём браузеру перезагрузить страницу

    const { values, changes } = this.collectChanges();

    if (!values.title || !values.text) {
      this.setStatus('error', 'Название и описание не могут быть пустыми');
      return;
    }
    if (Object.keys(changes).length === 0) {
      this.setStatus('info', 'Нет изменений');
      return;
    }

    this.onSave(changes);
  }

  // Строка состояния под кнопкой. type: info | success | error
  setStatus(type, text) {
    const el = document.getElementById('edit-status');
    el.className = `edit-status ${type}`;
    el.textContent = text;
  }

  // Блокирует кнопку на время запроса, чтобы не отправить дважды
  setBusy(isBusy) {
    const btn = document.getElementById('edit-save');
    btn.disabled = isBusy;
    btn.textContent = isBusy ? 'Сохраняю…' : 'Сохранить';
  }

  // После успешного сохранения новые значения становятся «текущими»
  setItem(item) {
    this.item = item;
    document.getElementById('edit-title').value = item.title ?? '';
    document.getElementById('edit-text').value = item.text ?? '';
    document.getElementById('edit-category').value = item.category ?? '';
  }

  render(item, onSave) {
    this.item = item;
    this.onSave = onSave;
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(item));
    document
      .getElementById('edit-form')
      .addEventListener('submit', this.handleSubmit.bind(this));
  }
}
