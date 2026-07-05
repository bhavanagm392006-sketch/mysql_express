const mysql=require('mysql2');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'bhav@2006',
    database:'college',
});

connection.connect(function(err){
    connection.query("insert into faculty values('prof.abc','math')",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });

});
connection.connect(function(err){
    connection.query("insert into library values('845','sixth lib')",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });

});
connection.connect(function(err){
    connection.query("insert into marks values('abc',45,46)",function( err,result,fields){
        if(err) throw err;
        console.log(result);
    });

});






module.exports=connection;