const express=require('express')
const mysql=require('mysql')
const router=express.Router()
var conn=mysql.createConnection({
    host:'127.0.0.1',
    user:'root',
    password:'',
    database:'nodefull'
})
conn.connect((err)=>{
    if(err) throw err
    else console.log('connected')
})

module.exports.up=function(username,email,password,callback){
    var query="INSERT INTO `register`(`username`,`email`,`password`) VALUES('"+username+"','"+email+"','"+password+"')";
    conn.query(query,callback)
    // console.log(query)
}
module.exports.emp=function(productname,price,category,quantity,callback){
var query="INSERT INTO `product`(pname,price,category,quantity) VALUES('"+productname+"','"+price+"','"+category+"','"+quantity+"')";
conn.query(query,callback)
}
module.exports.getAllProduct=function(callback){
var query="SELECT * FROM product";
conn.query(query,callback);
}

module.exports.getProId=function(id,callback){
    var query="SELECT * FROM product WHERE id=" +id;
    conn.query(query,callback)
}

module.exports.editPro=function(id,proname,price,category,quantity,callback){
    var query="UPDATE `product` SET `pname`='"+proname+"',`price`='"+price+"',`category`='"+category+"',`quantity`='"+quantity+"' WHERE id=" +id;
    conn.query(query,callback);
}

module.exports.delPro = function (id, callback) {
    var query = "delete from product where id=" + id;
    conn.query(query, callback);
  };

module.exports.searchPro = function (key, callback) {
    var query = 'SELECT  * from product where pname  like "%' + key + '%"';
    conn.query(query, callback);
    // console.log(query);
  };
