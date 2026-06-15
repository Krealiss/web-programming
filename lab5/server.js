const express = require('express');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = 3000;

// статичні файли фронтенду
app.use(express.static(path.join(__dirname, 'public')));
// зображення галереї окремо, щоб звертатись як /gallery/photo1.svg
app.use('/gallery', express.static(path.join(__dirname, 'gallery')));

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

// GET /api/users?sortBy=lastname&order=asc
// без параметрів — 10 випадкових
app.get('/api/users', (req, res) => {
  const { sortBy, order } = req.query;

  let users = [...ALL_USERS].sort(() => Math.random() - 0.5).slice(0, 10);

  if (sortBy === 'firstname' || sortBy === 'lastname') {
    users.sort((a, b) => {
      const cmp = a[sortBy].localeCompare(b[sortBy]);
      return order === 'desc' ? -cmp : cmp;
    });
  }

  // імітуємо затримку як в лаб. 4
  setTimeout(() => res.json(users), 1000);
});

// GET /api/users/new — перші 5 для футера
app.get('/api/users/new', (req, res) => {
  res.json(ALL_USERS.slice(0, 5));
});

// GET /api/gallery — список файлів із папки gallery/
app.get('/api/gallery', (req, res) => {
  const dir = path.join(__dirname, 'gallery');
  try {
    const files = fs.readdirSync(dir)
      .filter(f => /\.(jpe?g|png|gif|webp|svg)$/i.test(f));
    res.json(files);
  } catch {
    res.json([]);
  }
});

// GET /weather — місто + випадкова температура 0-30
app.get('/weather', (req, res) => {
  res.json({
    city: 'Kyiv',
    temperature: Math.floor(Math.random() * 31),
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});
