import"./modulepreload-polyfill-P2Xu9kJm.js";/* empty css              */function e(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function t(e){return`url('${encodeURI(String(e)).replace(/'/g,`%27`).replace(/\(/g,`%28`).replace(/\)/g,`%29`)}')`}var n=class{constructor(e){this.parent=e}getHTML(n){let r=Number(n.id);return`
      <div class="photo-card" id="photo-card-${r}" data-id="${r}">
        <div class="photo-thumb" style="${n.src?`background-image: ${t(n.src)}; background-size: cover; background-position: center;`:`background: linear-gradient(135deg, #34343F, #121218);`}"></div>
        <div class="photo-card-body">
          ${n.category?`<span class="photo-category">${e(n.category)}</span>`:``}
          <h3 class="photo-title">${e(n.title)}</h3>
        </div>
      </div>
    `}addListeners(e,t){document.getElementById(`photo-card-${Number(e.id)}`).addEventListener(`click`,t)}render(e,t){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e)),this.addListeners(e,t)}},r=class{constructor(e){this.parent=e}getHTML(e,t){return`
      <div class="btn-group filter-group" role="group" aria-label="Фильтр по категориям">
        ${e.map(e=>`
          <button type="button" class="btn filter-btn ${e===t?`active`:``}" data-category="${e}">${e}</button>
        `).join(``)}
      </div>
    `}addListeners(e){this.parent.querySelectorAll(`.filter-btn`).forEach(t=>{t.addEventListener(`click`,()=>{this.parent.querySelectorAll(`.filter-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),e(t.dataset.category)})})}render(e,t,n){this.parent.innerHTML=this.getHTML(e,t),this.addListeners(n)}},i=class{constructor(e){this.parent=e}getHTML(n){return`
      <div class="photo-detail">
        <div class="photo-detail-image" style="${n.src?`background-image: ${t(n.src)}; background-size: cover; background-position: center;`:`background: linear-gradient(135deg, #34343F, #121218);`}"></div>
        <div class="photo-detail-body">
          ${n.category?`<span class="photo-category">${e(n.category)}</span>`:``}
          <h2 class="photo-detail-title">${e(n.title)}</h2>
          <p class="photo-detail-text">${e(n.text)}</p>
        </div>
      </div>
    `}render(e){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e))}},a=class{constructor(e){this.parent=e}getHTML(){return`<button id="back-to-gallery" class="btn-cta secondary back-to-gallery" type="button">← Назад к галерее</button>`}addListeners(e){document.getElementById(`back-to-gallery`).addEventListener(`click`,e)}render(e){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.addListeners(e)}},o=class{constructor(e){this.parent=e,this.item=null,this.onSave=null}getHTML(t){return`
      <form class="edit-form" id="edit-form" novalidate>
        <h3 class="edit-title">Редактировать карточку</h3>

        <label class="field-label" for="edit-title">Название</label>
        <input class="field-input" id="edit-title" type="text" maxlength="100" value="${e(t.title)}">

        <label class="field-label" for="edit-text">Описание</label>
        <textarea class="field-input" id="edit-text" rows="4">${e(t.text)}</textarea>

        <label class="field-label" for="edit-category">Категория</label>
        <input class="field-input" id="edit-category" type="text" maxlength="40" value="${e(t.category||``)}">

        <button class="btn-cta primary edit-save" id="edit-save" type="submit">Сохранить</button>
        <p class="edit-status" id="edit-status" role="status"></p>
      </form>
    `}collectChanges(){let e={title:document.getElementById(`edit-title`).value.trim(),text:document.getElementById(`edit-text`).value.trim(),category:document.getElementById(`edit-category`).value.trim()},t={};return Object.keys(e).forEach(n=>{e[n]!==(this.item[n]??``)&&(t[n]=e[n])}),{values:e,changes:t}}handleSubmit(e){e.preventDefault();let{values:t,changes:n}=this.collectChanges();!t.title||!t.text?this.setStatus(`error`,`Название и описание не могут быть пустыми`):Object.keys(n).length===0?this.setStatus(`info`,`Нет изменений`):this.onSave(n)}setStatus(e,t){let n=document.getElementById(`edit-status`);n.className=`edit-status ${e}`,n.textContent=t}setBusy(e){let t=document.getElementById(`edit-save`);t.disabled=e,t.textContent=e?`Сохраняю…`:`Сохранить`}setItem(e){this.item=e,document.getElementById(`edit-title`).value=e.title??``,document.getElementById(`edit-text`).value=e.text??``,document.getElementById(`edit-category`).value=e.category??``}render(e,t){this.item=e,this.onSave=t,this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e)),document.getElementById(`edit-form`).addEventListener(`submit`,this.handleSubmit.bind(this))}},s=new class{async get(e){return this._request(`GET`,e)}async post(e,t){return this._request(`POST`,e,t)}async patch(e,t){return this._request(`PATCH`,e,t)}async delete(e){return this._request(`DELETE`,e)}async _request(e,t,n){let r={method:e,headers:{}};n!==void 0&&(r.headers[`Content-Type`]=`application/json`,r.body=JSON.stringify(n));let i;try{i=await fetch(t,r)}catch(e){return console.error(`Запрос не выполнен (сервер выключен или заблокирован CORS):`,e),{data:null,status:0}}let a=null;try{a=await i.json()}catch{}return{data:a,status:i.status}}},c=new class{constructor(){this.baseUrl=window.location.port===`3007`?``:`http://localhost:3007`}getStocks(){return`${this.baseUrl}/stocks`}getStockById(e){return`${this.baseUrl}/stocks/${e}`}createStock(){return`${this.baseUrl}/stocks`}removeStockById(e){return`${this.baseUrl}/stocks/${e}`}updateStockById(e){return`${this.baseUrl}/stocks/${e}`}},l=class{constructor(e,t){this.parent=e,this.id=t,this.form=null}get backSlot(){return document.getElementById(`back-slot`)}get cardSlot(){return document.getElementById(`photo-slot`)}get formSlot(){return document.getElementById(`edit-slot`)}get isAlive(){return!!(this.rootEl&&this.rootEl.isConnected)}getHTML(){return`
      <div id="photo-page" class="photo-page">
        <div id="back-slot"></div>
        <div id="photo-slot"><p class="state-message">Загрузка…</p></div>
        <div id="edit-slot"></div>
      </div>
    `}clickBack(){new u(this.parent).render()}async getData(){let{data:e,status:t}=await s.get(c.getStockById(this.id));this.isAlive&&(t===200&&e?this.renderData(e):t===404?this.renderMessage(`Карточка не найдена. Возможно, её уже удалили.`):this.renderMessage(`Не удалось загрузить карточку. Проверьте, что сервер запущен (npm run dev в папке с бэкендом).`))}renderMessage(e){this.cardSlot.innerHTML=`<p class="state-message error">${e}</p>`}renderCard(e){this.cardSlot.innerHTML=``,new i(this.cardSlot).render(e)}renderData(e){this.renderCard(e),this.form=new o(this.formSlot),this.form.render(e,this.saveChanges.bind(this))}async saveChanges(e){this.form.setBusy(!0),this.form.setStatus(`info`,`Сохраняю…`);let{data:t,status:n}=await s.patch(c.updateStockById(this.id),e);this.isAlive&&(this.form.setBusy(!1),n===200&&t?(this.renderCard(t),this.form.setItem(t),this.form.setStatus(`success`,`Карточка обновлена`)):n===404?this.form.setStatus(`error`,`Карточка не найдена — возможно, её уже удалили`):n===0?this.form.setStatus(`error`,`Нет связи с сервером. Проверьте, что он запущен`):this.form.setStatus(`error`,`Ошибка сервера (${n})`))}render(){this.parent.innerHTML=``,this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.rootEl=document.getElementById(`photo-page`),new a(this.backSlot).render(this.clickBack.bind(this)),this.getData()}},u=class{constructor(e){this.parent=e,this.activeCategory=`Все`,this.items=[]}get pageRoot(){return document.getElementById(`gallery-grid`)}get categories(){let e=this.items.map(e=>e.category).filter(Boolean);return[`Все`,...new Set(e)]}getHTML(){return`
      <div class="gallery-head">
        <h1 class="home-title">Галерея фотографий</h1>
        <p class="home-desc">Коллекция фотографий по категориям. Данные загружаются с сервера по API.</p>
      </div>
      <div id="filter-root"></div>
      <p id="gallery-state" class="state-message">Загрузка…</p>
      <div id="gallery-grid" class="gallery-grid"></div>
    `}clickPhoto(e){new l(this.parent,e.currentTarget.dataset.id).render()}setState(e,t=!1){let n=document.getElementById(`gallery-state`);n.textContent=e,n.className=t?`state-message error`:`state-message`,n.hidden=!e}async getData(){let{data:e,status:t}=await s.get(c.getStocks());this.gridEl.isConnected&&(t!==200||!Array.isArray(e)?this.setState(`Не удалось загрузить карточки. Проверьте, что сервер запущен (npm run dev в папке с бэкендом).`,!0):(this.items=e,this.renderFilter(),this.renderCards()))}renderFilter(){let e=document.getElementById(`filter-root`);e.innerHTML=``,this.categories.length>1&&new r(e).render(this.categories,this.activeCategory,this.changeCategory.bind(this))}renderCards(){this.pageRoot.innerHTML=``;let e=this.items.filter(e=>this.activeCategory===`Все`||e.category===this.activeCategory);this.setState(e.length===0?`Карточек не найдено`:``),e.forEach(e=>{new n(this.pageRoot).render(e,this.clickPhoto.bind(this))})}changeCategory(e){this.activeCategory=e,this.renderCards()}render(){this.parent.innerHTML=``,this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.gridEl=this.pageRoot,this.getData()}};new u(document.getElementById(`root`)).render();