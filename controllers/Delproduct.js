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

router.get('/:id',function(req,res){
    var id = req.params.id;
    mod.getProId(id,function(err,result){

        res.render('del_product.ejs' ,{result});
    });
});

router.get('/',isAuth,(req,res)=>{
    res.render('del_product')
})

router.post('/:id',function(req,res){
    var id = req.params.id;
    mod.delPro(id,function(err,result){
        res.redirect('/product');
    });

});

module.exports=router
