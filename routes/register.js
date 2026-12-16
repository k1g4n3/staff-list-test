var express = require('express');
var GhiDanh = express.Router();

let { MongoClient } = require('mongodb-legacy');
let client = new MongoClient('mongodb://127.0.0.1')
let csdl = client.db('quanlysach')

let bcrypt = require('bcrypt')

GhiDanh.route('/')
.get(function (req, res, next) {
  res.render('ghidanh.ejs')
})

.post(function (req, res, next) {
  bcrypt.hash(req.body.txtPassword, 10, function (err, encrypted) {
  csdl.collection('quantri')
    .insertOne({ "username": req.body.txtUsername, 
                "password": encrypted })
    .then(ketqua => {res.redirect('/'); })
    .catch(loi => {res.end('ko chen duoc: ' + JSON.stringify(ketqua)) })
  })  
});

module.exports = GhiDanh;