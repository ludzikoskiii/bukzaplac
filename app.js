const express = require('express');
const app = express()
const port = 3000
const path = require('path');
const bodyParser = require('body-parser');


app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'pug');
app.use(express.static(path.join(__dirname, 'public')));

app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get('/', (req, res) => {
  res.render('index', { title: 'Express' });
});

app.get('/coupons', (req, res) => {
  res.render('coupons', { title: 'Express' });
});

app.get('/charts', (req, res) => {
  res.render('charts', { title: 'Express' });
});

app.get('/settings', (req, res) => {
  res.render('settings', { title: 'Express' });
});

app.get('/log', (req, res) => {
  res.render('log', { title: 'Express' });
});

app.get('/log', (req, res) => {
  res.render('log', { title: 'Express' });
});

app.get('/main', (req, res) => {
  res.render('main', { title: 'Express' });
});

app.post('/log', (req, res) => {
  const { email, password } = req.body;
  res.redirect('/main');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
console.log(__dirname)