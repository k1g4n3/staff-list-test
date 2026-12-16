var express = require('express');
var DangNhap = express.Router();

let { MongoClient } = require('mongodb-legacy');
let client = new MongoClient('mongodb://127.0.0.1')
let csdl = client.db('quanlysach')

let bcrypt = require('bcrypt')

DangNhap.route('/')
.get(function (req, res, next) {
  res.render('dangnhap.ejs')
})
.post(function (req, res, next) {
  csdl.collection('quantri')
    .findOne({ "username": req.body.txtUsername })
    .then(nguoidung => {
      if (nguoidung) {
        bcrypt.compare(req.body.txtPassword, nguoidung.password, (err, same) => {
          if (same) {
            req.session.userId = nguoidung._id
            res.redirect('/')
          }
          else res.redirect('/dangnhap')
        })
      }
      else res.redirect('/dangnhap')
    })
    .catch(loi => {res.end('ko chen duoc: ' + JSON.stringify(ketqua)) })
});

module.exports = DangNhap;