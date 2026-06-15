function init() {
  const root = document.getElementById('main');

  // структура сторінки
  const header      = document.createElement('header');
  const mainSection = document.createElement('main');
  const footer      = document.createElement('footer');
  root.append(header, mainSection, footer);

  // панелі
  const leftPanel  = makePanel('leftPanel');
  const content    = makePanel('content');
  const rightPanel = makePanel('rightPanel');
  mainSection.append(leftPanel, content, rightPanel);

  // стан таблиці живе тут — renderTable і updateScore замикаються на ці змінні
  let currentUsers = [];
  let sortAsc = true;

  // ---- header ----
  const contentTitle = document.createElement('h2');
  contentTitle.id = 'contentTitle';
  content.appendChild(contentTitle);

  ['User Rating', 'News', 'Contacts', 'About'].forEach(label => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      contentTitle.textContent = label;
    });
    header.appendChild(btn);
  });

  // ---- footer ----
  const newUsers = getNewUsers();

  const currentUsersDiv = document.createElement('div');
  currentUsersDiv.innerHTML = `<strong>Current users:</strong><br>${ALL_USERS.length}`;

  const newUsersDiv = document.createElement('div');
  newUsersDiv.innerHTML = `<strong>New users:</strong><br>${newUsers.map(u => u.firstname).join(', ')}`;

  footer.append(currentUsersDiv, newUsersDiv);

  // ---- content: через 1с ховаємо лоадер, показуємо "No users" + кнопку ----
  const contentLoader = content.querySelector('.loader');

  setTimeout(() => {
    contentLoader.style.display = 'none';

    const noUsersText = document.createElement('p');
    noUsersText.id = 'noUsersText';
    noUsersText.textContent = 'No users';

    const getUsersBtn = document.createElement('button');
    getUsersBtn.id = 'getUsersBtn';
    getUsersBtn.textContent = 'Get Users';

    getUsersBtn.addEventListener('click', async () => {
      getUsersBtn.disabled = true;
      getUsersBtn.textContent = 'Завантаження...';

      currentUsers = await fetchUsers();

      noUsersText.remove();
      getUsersBtn.remove();

      renderTable();
      updateScore();
    });

    content.append(noUsersText, getUsersBtn);
  }, 1000);

  // ---- leftPanel: через 1с показуємо пошук ----
  const leftLoader = leftPanel.querySelector('.loader');

  setTimeout(() => {
    leftLoader.style.display = 'none';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Пошук по таблиці...';

    const searchBtn = document.createElement('button');
    searchBtn.className = 'search-btn';
    searchBtn.textContent = 'Пошук';

    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.toLowerCase().trim();
      document.querySelectorAll('#userTable tbody tr').forEach(row => {
        // toggle щоб зняти підсвітку коли поле очищене
        row.classList.toggle('highlight', !!query && row.textContent.toLowerCase().includes(query));
      });
    });

    // пошук також по Enter
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') searchBtn.click();
    });

    leftPanel.append(searchInput, searchBtn);
  }, 1000);

  // ---- rightPanel: через 1с показуємо score і чекбокс ----
  const rightLoader = rightPanel.querySelector('.loader');

  const scoreEl = document.createElement('p');
  scoreEl.id = 'scoreEl';

  const editLabel    = document.createElement('label');
  const editCheckbox = document.createElement('input');
  editCheckbox.type = 'checkbox';
  editCheckbox.id   = 'editMode';
  editLabel.append(editCheckbox, ' Edit table');

  editCheckbox.addEventListener('change', () => {
    if (currentUsers.length) renderTable();
  });

  setTimeout(() => {
    rightLoader.style.display = 'none';
    rightPanel.append(scoreEl, editLabel);
  }, 1000);

  // ---- функції ----

  function renderTable() {
    const existing = document.getElementById('userTable');
    if (existing) existing.remove();

    const table = document.createElement('table');
    table.id = 'userTable';

    // thead
    const thead  = document.createElement('thead');
    const hRow   = document.createElement('tr');

    const thFirst = document.createElement('th');
    thFirst.textContent = 'First Name';

    // клік по цьому заголовку сортує таблицю
    const thLast = document.createElement('th');
    thLast.textContent = `Last Name ${sortAsc ? '↑' : '↓'}`;
    thLast.className = 'sortable';
    thLast.addEventListener('click', () => {
      currentUsers.sort((a, b) =>
        sortAsc
          ? a.lastname.localeCompare(b.lastname)
          : b.lastname.localeCompare(a.lastname)
      );
      sortAsc = !sortAsc;
      renderTable();
    });

    const thScore = document.createElement('th');
    thScore.textContent = 'Score';

    hRow.append(thFirst, thLast, thScore);

    if (editCheckbox.checked) {
      hRow.appendChild(document.createElement('th'));
    }

    thead.appendChild(hRow);

    // tbody
    const tbody = document.createElement('tbody');

    currentUsers.forEach(user => {
      const row = document.createElement('tr');

      ['firstname', 'lastname', 'score'].forEach(field => {
        const td = document.createElement('td');
        td.textContent = user[field];
        row.appendChild(td);
      });

      if (editCheckbox.checked) {
        const tdDel  = document.createElement('td');
        const delBtn = document.createElement('button');
        delBtn.className   = 'delete-btn';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
          currentUsers = currentUsers.filter(u => u !== user);
          renderTable();
          updateScore();
        });
        tdDel.appendChild(delBtn);
        row.appendChild(tdDel);
      }

      tbody.appendChild(row);
    });

    table.append(thead, tbody);
    content.appendChild(table);
  }

  function updateScore() {
    const total = currentUsers.reduce((sum, u) => sum + u.score, 0);
    scoreEl.textContent = `Total score: ${total}`;
  }
}

// окремо, бо не залежить від стану init
function makePanel(id) {
  const div    = document.createElement('div');
  div.id       = id;
  const loader = document.createElement('div');
  loader.className = 'loader';
  div.appendChild(loader);
  return div;
}

init();
