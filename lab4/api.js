const ALL_USERS = [
  { firstname: 'John',     lastname: 'Smith',    score: 88 },
  { firstname: 'Jane',     lastname: 'Doe',      score: 72 },
  { firstname: 'Mike',     lastname: 'Johnson',  score: 95 },
  { firstname: 'Sara',     lastname: 'Williams', score: 64 },
  { firstname: 'Tom',      lastname: 'Brown',    score: 81 },
  { firstname: 'Emma',     lastname: 'Jones',    score: 77 },
  { firstname: 'Chris',    lastname: 'Davis',    score: 90 },
  { firstname: 'Olivia',   lastname: 'Miller',   score: 68 },
  { firstname: 'Liam',     lastname: 'Wilson',   score: 55 },
  { firstname: 'Sophia',   lastname: 'Moore',    score: 83 },
  { firstname: 'Noah',     lastname: 'Taylor',   score: 91 },
  { firstname: 'Ava',      lastname: 'Anderson', score: 74 },
  { firstname: 'James',    lastname: 'Thomas',   score: 62 },
  { firstname: 'Mia',      lastname: 'Jackson',  score: 86 },
  { firstname: 'Logan',    lastname: 'White',    score: 79 },
  { firstname: 'Harper',   lastname: 'Harris',   score: 93 },
  { firstname: 'Ethan',    lastname: 'Martin',   score: 57 },
  { firstname: 'Amelia',   lastname: 'Garcia',   score: 70 },
  { firstname: 'Oliver',   lastname: 'Martinez', score: 84 },
  { firstname: 'Isabella', lastname: 'Robinson', score: 66 },
];

// повертає 10 випадкових юзерів з масиву з затримкою 1 секунда
function fetchUsers() {
  return new Promise(resolve => {
    setTimeout(() => {
      const shuffled = [...ALL_USERS].sort(() => Math.random() - 0.5);
      resolve(shuffled.slice(0, 10));
    }, 1000);
  });
}

// перші 5 для футера
function getNewUsers() {
  return ALL_USERS.slice(0, 5);
}
