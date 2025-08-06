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
router.get('/', function(req,res){
    mod.getAllProduct(function(err,result){
        res.render('product',{result})
    })
})

router.get('/',isAuth,(req,res)=>{
    res.render('product')
})
router.post('/',function(req,res){
    var pname=req.body.product;
    var price=req.body.price;
    var category=req.body.category;
    var quantity=req.body.quantity;

    mod.emp(pname,price,category,quantity,function(err,result){
        console.log('Product addded');
        res.redirect('/product');
    })
})
module.exports=router
