var express=require('express')
var session=require('express-session')
var mysql=require('mysql')
var bodyParser=require('body-parser')
var{check,validationResult} =require('express-validator')
var ejs=require('ejs')
var app=express()

app.set('view engine','ejs')
app.use(express.static('/public'))
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())

var mod=require('./models/db')

app.use(session({
secret:'key that will sign coookies',
resave:false,
saveUninitialized:false
}))

app.get("/",(req,res)=>{
    req.session.isAuth=true
    console.log(req.session)
    console.log(req.session.id)
    res.send("welcome")
})

var reg=require('./controllers/register')
var log=require('./controllers/login')
var out=require('./controllers/logout')
var hom=require('./controllers/home')
var product=require('./controllers/product')
var editpro=require('./controllers/edit_product')
var delpro=require('./controllers/delProduct')
var search=require('./controllers/search')

var port=process.env.PORT||4000
app.listen(port,()=>console.log(`App started at: ${port}`))

app.use('/register',reg)
app.use('/login',log)
app.use('/logout',out)
app.use('/home',hom)
app.use('/product',product)
app.use('/edit_product',editpro)
app.use('/del_product',delpro)
app.use('/product',search)
