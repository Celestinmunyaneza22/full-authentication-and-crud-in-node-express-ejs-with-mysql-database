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

const isAuth=(req,res,next)=>{
    if(req.session.isAuth){
       next()
    }else{
       res.redirect('/login')
    }
}

router.get('/',isAuth,(req,res)=>{
    res.render('home')
})

router.post('/search',function(req,res){
    var key = req.body.search;
    mod.searchPro(key,function(err,result){
    console.log(result);
    res.render('product.ejs',{result});
    });
});
module.exports=router
