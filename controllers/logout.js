var express = require('express');
var router = express.Router();
var session=require('express-session')

router.use(session({
    secret:'key that will sign coookies',
    resave:false,
    saveUninitialized:false
    }))

router.post("/",(req,res)=>{
    req.session.destroy((err)=>{
        if(err) throw err;
        res.redirect('/login')
    })
})

module.exports=router

