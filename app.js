const express = require('express');
const bcrypt = require('bcrypt');

const app = express()
const port = 3000
const path = require('path');
//USE

app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'pug');
app.use(express.static(path.join(__dirname, 'public')));

app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

//GET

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

app.get('/main', (req, res) => {
  res.render('main', { title: 'Express' });
});

app.get('/register', (req, res) => {
  res.render('register', { title: 'Express' });
});
//POST

app.post('/log', (req, res) => {
  const { email, password } = req.body;
  res.redirect( '/main');
});

app.post('/register', async (req, res) => {
  const { email, password, passwordRepeat } = req.body;

   //VALIDATION

  if(!email || !password || !passwordRepeat ) {
  res.status(400).send('Email or password are required');
  return;
}
  if(password !== passwordRepeat) {
    res.status(400).send('Passwords do not match');
    return;
  }
  //HASHING

  try{
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  //TRY/CATCH
  res.redirect( '/main');
} catch(err) {
  res.status(500).send('Server error');
}


});

//LISTEN

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});