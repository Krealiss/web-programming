async function init() {
  const root = document.getElementById('main');

  const header      = document.createElement('header');
  const mainSection = document.createElement('main');
  const footer      = document.createElement('footer');
  root.append(header, mainSection, footer);

  const leftPanel  = makePanel('leftPanel');
  const content    = makePanel('content');
  const rightPanel = makePanel('rightPanel');
  mainSection.append(leftPanel, content, rightPanel);

  // стан
  let currentUsers = [];
  let usersLoaded  = false;
  let sortBy       = null;
  let sortOrder    = 'asc';

  // ---- content: заголовок + тіло ----
  const contentTitle = document.createElement('h2');
  contentTitle.id    = 'contentTitle';

  const contentBody = document.createElement('div');
  contentBody.id    = 'contentBody';

  content.append(contentTitle, contentBody);

  // ---- header: кнопки вкладок ----
  const tabs = [
    { label: 'User Rating', key: 'users'   },
    { label: 'News',        key: 'news'    },
    { label: 'Contacts',    key: 'contacts'},
    { label: 'About',       key: 'about'   },
    { label: 'Галерея',     key: 'gallery' },
  ];

  tabs.forEach(tab => {
    const btn = document.createElement('button');
    btn.textContent = tab.label;
    btn.addEventListener('click', () => switchTab(tab));
    header.appendChild(btn);
  });

  // ---- footer ----
  const newUsers = await getNewUsers();

  const currentUsersDiv = document.createElement('div');
  currentUsersDiv.innerHTML = `<strong>Current users:</strong><br>20`;

  const newUsersDiv = document.createElement('div');
  newUsersDiv.innerHTML = `<strong>New users:</strong><br>${newUsers.map(u => u.firstname).join(', ')}`;

  footer.append(currentUsersDiv, newUsersDiv);

  // ---- leftPanel: через 1с — пошук ----
  const leftLoader = leftPanel.querySelector('.loader');

  setTimeout(() => {
    leftLoader.style.display = 'none';

    const searchInput = document.createElement('input');
    searchInput.type        = 'text';
    searchInput.placeholder = 'Пошук по таблиці...';

    const searchBtn       = document.createElement('button');
    searchBtn.className   = 'search-btn';
    searchBtn.textContent = 'Пошук';

    searchBtn.addEventListener('click', () => {
      const q = searchInput.value.toLowerCase().trim();
      document.querySelectorAll('#userTable tbody tr').forEach(row => {
        row.classList.toggle('highlight', !!q && row.textContent.toLowerCase().includes(q));
      });
    });

    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') searchBtn.click();
    });

    leftPanel.append(searchInput, searchBtn);
  }, 1000);

  // ---- rightPanel: через 1с — score, edit, weather ----
  const rightLoader = rightPanel.querySelector('.loader');

  const scoreEl = document.createElement('p');
  scoreEl.id    = 'scoreEl';

  const editLabel    = document.createElement('label');
  const editCheckbox = document.createElement('input');
  editCheckbox.type  = 'checkbox';
  editCheckbox.id    = 'editMode';
  editLabel.append(editCheckbox, ' Edit table');

  editCheckbox.addEventListener('change', () => {
    if (usersLoaded) renderTable();
  });

  const weatherEl = document.createElement('div');
  weatherEl.id    = 'weatherEl';

  setTimeout(() => {
    rightLoader.style.display = 'none';
    rightPanel.append(scoreEl, editLabel, weatherEl);
    loadWeather();
  }, 1000);

  // погода оновлюється кожну хвилину
  async function loadWeather() {
    const data = await fetch('/weather').then(r => r.json());
    weatherEl.innerHTML = `
      <div class="weather-block">
        <span class="weather-city">${data.city}</span>
        <span class="weather-temp">${data.temperature}°C</span>
      </div>`;
  }

  setInterval(loadWeather, 60_000);

  // ---- content loader ховається через 1с ----
  const contentLoader = content.querySelector('.loader');
  setTimeout(() => {
    contentLoader.style.display = 'none';
    // відкриваємо вкладку "User Rating" за замовчуванням
    switchTab(tabs[0]);
  }, 1000);

  // ---- перемикання вкладок ----
  function switchTab(tab) {
    contentTitle.textContent = tab.label;
    contentBody.innerHTML    = '';

    if (tab.key === 'users') {
      if (usersLoaded) {
        renderTable();
      } else {
        showGetUsersUI();
      }
    } else if (tab.key === 'gallery') {
      showGallery();
    } else {
      const msg        = document.createElement('p');
      msg.style.color  = '#7f8c8d';
      msg.textContent  = `Вміст розділу "${tab.label}" ще не додано.`;
      contentBody.appendChild(msg);
    }
  }

  // ---- вкладка "User Rating" ----
  function showGetUsersUI() {
    const noUsers        = document.createElement('p');
    noUsers.id           = 'noUsersText';
    noUsers.textContent  = 'No users';

    const btn        = document.createElement('button');
    btn.id           = 'getUsersBtn';
    btn.textContent  = 'Get Users';

    btn.addEventListener('click', async () => {
      btn.disabled       = true;
      btn.textContent    = 'Завантаження...';
      currentUsers       = await fetchUsers();
      usersLoaded        = true;
      contentBody.innerHTML = '';
      renderTable();
      updateScore();
    });

    contentBody.append(noUsers, btn);
  }

  // ---- таблиця ----
  function renderTable() {
    const existing = document.getElementById('userTable');
    if (existing) existing.remove();

    const table = document.createElement('table');
    table.id    = 'userTable';

    const thead = document.createElement('thead');
    const hRow  = document.createElement('tr');

    const thFirst       = document.createElement('th');
    thFirst.textContent = 'First Name';

    // клік → сервер повертає відсортований список
    const thLast      = document.createElement('th');
    thLast.className  = 'sortable';
    thLast.textContent = `Last Name ${sortBy === 'lastname' ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}`;

    thLast.addEventListener('click', async () => {
      if (sortBy === 'lastname') {
        sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        sortBy    = 'lastname';
        sortOrder = 'asc';
      }
      // сортування на боці сервера
      currentUsers = await fetchUsers(sortBy, sortOrder);
      renderTable();
      updateScore();
    });

    const thScore       = document.createElement('th');
    thScore.textContent = 'Score';

    hRow.append(thFirst, thLast, thScore);
    if (editCheckbox.checked) hRow.appendChild(document.createElement('th'));

    thead.appendChild(hRow);

    const tbody = document.createElement('tbody');
    currentUsers.forEach(user => {
      const row = document.createElement('tr');

      ['firstname', 'lastname', 'score'].forEach(field => {
        const td       = document.createElement('td');
        td.textContent = user[field];
        row.appendChild(td);
      });

      if (editCheckbox.checked) {
        const td     = document.createElement('td');
        const delBtn = document.createElement('button');
        delBtn.className   = 'delete-btn';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
          currentUsers = currentUsers.filter(u => u !== user);
          renderTable();
          updateScore();
        });
        td.appendChild(delBtn);
        row.appendChild(td);
      }

      tbody.appendChild(row);
    });

    table.append(thead, tbody);
    contentBody.appendChild(table);
  }

  function updateScore() {
    const total        = currentUsers.reduce((s, u) => s + u.score, 0);
    scoreEl.textContent = `Total score: ${total}`;
  }

  // ---- галерея ----
  async function showGallery() {
    const loader       = document.createElement('div');
    loader.className   = 'loader';
    contentBody.appendChild(loader);

    const files = await fetch('/api/gallery').then(r => r.json());
    loader.remove();

    if (files.length === 0) {
      const msg       = document.createElement('p');
      msg.style.color = '#7f8c8d';
      msg.textContent = 'Зображень немає. Додайте файли до папки gallery/.';
      contentBody.appendChild(msg);
      return;
    }

    const grid       = document.createElement('div');
    grid.className   = 'gallery-grid';

    files.forEach(file => {
      const img     = document.createElement('img');
      img.src       = `/gallery/${file}`;
      img.alt       = file;
      img.className = 'gallery-img';
      grid.appendChild(img);
    });

    contentBody.appendChild(grid);
  }
}

function makePanel(id) {
  const div        = document.createElement('div');
  div.id           = id;
  const loader     = document.createElement('div');
  loader.className = 'loader';
  div.appendChild(loader);
  return div;
}

init();
