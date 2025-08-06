var express=require('express')
var session=require('express-session')
var mysql=require('mysql')
var bodyParser=require('body-parser')
var{check,validationResult} =require('express-validator')
var router=express.Router()

router.use(bodyParser.urlencoded({extended:true}))
router.use(bodyParser.json())

var mod=require.main.require('./models/db')

router.use(session({
secret:'key that will sign coookies',
resave:false,
saveUninitialized:false
}))

var conn=mysql.createConnection({
    host:'127.0.0.1',
    user:'root',
    password:'',
    database:'nodefull '
})

router.get('/',function(req,res){
    res.render('login.ejs')
})

router.post('/', (req, res) => {
    const { username, password } = req.body;
  
    if (!username || !password) {
      return res.status(400).json({ message: 'Please provide username and password' });
    }
  
    // Fetch user from the database
    const sql = 'SELECT * FROM register WHERE username = ? and password=?';
    conn.query(sql, [username,password], async (err, result) => {
      if (err || result.length == 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const user = result[0];
      // Create a session
      req.session.user = { id: user.id, username: user.username, email: user.email };
      req.session.isAuth=true
      res.send(`<h2>Welcome,${user.username}!</h2><a style="text-decoration:none;" href="/home">Go to Home</a>`)
    });
  });
  
  module.exports=router
