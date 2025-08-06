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
router.get("/",function(req,res){
    res.render("register.ejs")
    })
router.post("/",
     [check("username").notEmpty().withMessage("username is required"),
     check("password").notEmpty().withMessage("password is required"),
    check("email").notEmpty().isEmail().withMessage("valid email is required")
    ],
    function(req,res){
        const errors=validationResult(req);
        if(!errors.isEmpty()){
        return res.status(422).json({errors:errors.array()})
        }
        mod.up(
        req.body.username,
        req.body.email,
        req.body.password
        );
        }
    )
module.exports=router
