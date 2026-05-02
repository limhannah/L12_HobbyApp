//Dance Practice Tracker App (In-memory, GET/POST only, no Bootstrap)

// app.js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

let items = [
  { id: 1, title: 'Hip-Hop Routine #1', description: 'Fast-paced choreography with sharp moves', comment: 'Energizing' },
  { id: 2, title: 'K-pop Dance #3', description: 'Smooth moves and body wave', comment: 'Confident' }
];

// Home Page
app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Peter's Dance Practice Tracker!</h1>
    <p>Tracking my weekly moves and grooves.</p>
    <nav>
      <a href="/items">View Routines</a> | <a href="/addItem">Add New Routine</a>
    </nav>
  `);
});

// List Page
app.get('/items', (req, res) => {
  let list = '';
  for (let i = 0; i < items.length; i++) {
    list += `<li>
      <strong>${items[i].title}</strong> ( <a href="/editItem/${items[i].id}">Edit</a> )<br>
      ${items[i].description}<br>
      Comment: ${items[i].comment}<br>
      <form action="/deleteItem" method="POST" style="display:inline">
        <input type="hidden" name="id" value="${items[i].id}">
        <button type="submit">Delete</button>
      </form>
    </li><br>`;
  }
  res.send(`
    <h1>My Dance Routines</h1>
    <ul>${list}</ul>
    <a href="/">Back to Home</a>
  `);
});

// Add Item Page (Form)
app.get('/addItem', (req, res) => {
  res.send(`
    <h1>Add a New Dance Routine</h1>
    <form action="/addItem" method="POST">
      Title: <input type="text" name="title" required><br>
      Description: <input type="text" name="description" required><br>
      Comment: <input type="text" name="comment" required><br>
      <button type="submit">Add Routine</button>
    </form>
    <a href="/">Back to Home</a>
  `);
});

// Add Item Route
app.post('/addItem', (req, res) => {
  let newId;
  if (items.length === 0) {
    newId = 1;
  } else {
    newId = items[items.length - 1].id + 1;
  }
  const newItem = {
    id: newId,
    title: req.body.title,
    description: req.body.description,
    comment: req.body.comment
  };
  items.push(newItem);
  res.redirect('/items');
});

// Delete Item Route
app.post('/deleteItem', (req, res) => {
  const id = parseInt(req.body.id);
  items = items.filter(item => item.id !== id);
  res.redirect('/items');
});

// Edit Item Page (Form)
app.get('/editItem/:id', (req, res) => {
  const id = parseInt(req.params.id);
  let item = null;

  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      item = items[i];
      break;
    }
  }

  if (!item) {
    return res.send('<p>Item not found.</p><a href="/items">Back to List</a>');
  }

  res.send(`
    <h1>Edit Dance Routine</h1>
    <form action="/editItem/${item.id}" method="POST">
      Title: <input type="text" name="title" value="${item.title}" required><br>
      Description: <input type="text" name="description" value="${item.description}" required><br>
      Comment: <input type="text" name="comment" value="${item.comment}" required><br>
      <button type="submit">Update Routine</button>
    </form>
    <a href="/items">Back to List</a>
  `);
});

// Edit Item Route (POST)
app.post('/editItem/:id', (req, res) => {
  const id = parseInt(req.params.id);

  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      items[i].title = req.body.title;
      items[i].description = req.body.description;
      items[i].comment = req.body.comment;
      break;
    }
  }

  res.redirect('/items');
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
