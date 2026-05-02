// Dance Practice Tracker App (Enhanced with Bootstrap, includes View and Edit)

const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let items = [
  {
    id: 1,
    title: 'Hip-Hop Routine #1',
    description: 'Fast-paced choreography with sharp moves',
    comment: 'Energizing'
  },
  {
    id: 2,
    title: 'K-pop Dance #3',
    description: 'Smooth moves and body wave',
    comment: 'Confident'
  }
];

// Home Page
app.get('/', (req, res) => {
  res.render('index');
});

// List Page
app.get('/items', (req, res) => {
  res.render('items', { items: items });
});

// View Item Page
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const itemDetails = items.find(itemDetails => itemDetails.id === id);

  if (!itemDetails) {
    return res.send('<p>Item not found</p><a href="/itemDetails">Back</a>');
  }

  res.render('itemDetails', { itemDetails: itemDetails });
});

// Add Item Form
app.get('/addItem', (req, res) => {
  res.render('addItem');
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

// Edit Item Page
app.get('/editItem/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(item => item.id === id);

  if (!item) {
    return res.send('<p>Item not found</p><a href="/items">Back</a>');
  }

  res.render('editItem', { item: item });
});

// Edit Item Route
app.post('/editItem/:id', (req, res) => {
  let item = null;
  const id = parseInt(req.params.id);

  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      item = items[i];
      break;
    }
  }

  if (item) {
    item.title = req.body.title;
    item.description = req.body.description;
    item.comment = req.body.comment;
  }
  res.redirect('/items');
});

// Delete Item Route
app.post('/deleteItem', (req, res) => {
  const id = parseInt(req.body.id);
  items = items.filter(item => item.id !== id);
  res.redirect('/items');
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
