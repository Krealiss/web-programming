// fetchUsers тепер іде на сервер
// sortBy: 'firstname' | 'lastname' — якщо не передано, сервер повертає в довільному порядку
// order: 'asc' | 'desc'
async function fetchUsers(sortBy, order) {
  const params = new URLSearchParams();
  if (sortBy) params.set('sortBy', sortBy);
  if (order)  params.set('order',  order);

  const qs  = params.toString();
  const res = await fetch('/api/users' + (qs ? '?' + qs : ''));
  return res.json();
}

async function getNewUsers() {
  const res = await fetch('/api/users/new');
  return res.json();
}
