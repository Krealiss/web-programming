// завдання 1
// fn викликається всередині setTimeout, результат іде в resolve
function invokeAfterDelay(fn, delay) {
  return new Promise(resolve => {
    setTimeout(() => resolve(fn()), delay);
  });
}


// завдання 2
function produceRandomAfterDelay(delay) {
  return invokeAfterDelay(() => Math.floor(Math.random() * 11), delay);
}


// завдання 3
// resolve без аргументів — нас цікавить тільки сам факт очікування
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// завдання 4
const DB = [
  { id: 0, name: 'John', age: 23, city: 'Boston'      },
  { id: 1, name: 'Jane', age: 19, city: 'New York'    },
  { id: 2, name: 'Mike', age: 25, city: 'Chicago'     },
  { id: 3, name: 'Sara', age: 30, city: 'Los Angeles' },
];

function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = DB.find(u => u.id === id);
      user ? resolve(user) : reject(new Error('User not found'));
    }, 1000);
  });
}


// завдання 5
// allSettled не кидає виключення якщо якийсь проміс відхилений —
// просто повертає { status, value/reason } для кожного
async function loadUsers(ids) {
  const results = await Promise.allSettled(ids.map(id => getUser(id)));
  return results.map(r =>
    r.status === 'fulfilled' ? r.value : { error: r.reason.message }
  );
}


// завдання 6
function logCall(callback) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('час:', new Date().toLocaleTimeString('uk-UA'));
      resolve(callback());
    }, 1000);
  });
}


// завдання 7
async function showUsers(ids) {
  console.log('loading');
  try {
    const users = await loadUsers(ids);
    users.forEach(u => console.log(u));
  } finally {
    // finally спрацює і при успіху, і при помилці
    console.log('loading finished');
  }
}


// ---- демо ----

(async () => {
  console.log('--- invokeAfterDelay ---');
  const num = await invokeAfterDelay(() => Math.floor(Math.random() * 11), 500);
  console.log('random:', num);

  console.log('\n--- produceRandomAfterDelay (сума двох) ---');
  // запускаємо паралельно, чекаємо обидва
  const [a, b] = await Promise.all([
    produceRandomAfterDelay(500),
    produceRandomAfterDelay(500),
  ]);
  console.log(`${a} + ${b} = ${a + b}`);

  console.log('\n--- sleep ---');
  console.log('до sleep');
  await sleep(500);
  console.log('після 500ms');

  console.log('\n--- getUser ---');
  const user = await getUser(2);
  console.log(user);
  try {
    await getUser(99);
  } catch (e) {
    console.log('помилка:', e.message);
  }

  console.log('\n--- loadUsers (один id неіснуючий) ---');
  const loaded = await loadUsers([0, 1, 99]);
  loaded.forEach(u => console.log(u));

  console.log('\n--- logCall x4 (ланцюжок, ~4 секунди) ---');
  await logCall(() => console.log('виклик 1'))
    .then(() => logCall(() => console.log('виклик 2')))
    .then(() => logCall(() => console.log('виклик 3')))
    .then(() => logCall(() => console.log('виклик 4')));

  console.log('\n--- showUsers ---');
  await showUsers([0, 3, 99]);
})();
