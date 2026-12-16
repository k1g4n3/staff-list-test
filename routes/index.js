var express = require('express');
var router = express.Router();

let { ObjectId, MongoClient } = require('mongodb-legacy');
let client = new MongoClient('mongodb://127.0.0.1')
let csdl = client.db('quanlysach')

let bcrypt = require('bcrypt')

router.get('*', function (req, res, next) {
  res.locals.userId = req.session.userId
  next();
});

router.get('/nhan', function (req, res, next) {
  res.end('GET nhan tin hieu: ' + req.query.txtTen + req.query.txtTuoi)
});
router.post('/nhan', function (req, res, next) {
  res.end('POST nhan tin hieu: ' + req.body.txtTen + req.body.txtTuoi)
});

// localhost:3000/tim =========================================
router.get('/tim', function (req, res, next) {
    res.render('timnv.ejs');
});

router.get('/xoa/:maso', function (req, res, next) {
  console.log(req.params.maso)
  csdl.collection('nhanvien')
  .deleteOne({ "_id": new ObjectId(req.params.maso) })
      .then(ketqua => { res.redirect('/') })
      .catch(loi => { res.end('ko xoa duoc: ' + JSON.stringify(loi)) })
});

router.get('/', function (req, res, next) {
  let ten = req.query.txtTen || ""
  let tranghientai = parseInt(req.query.page) || 1;
  let sonvmoitrang = 3;
  let tongsonhanvien;
  let dieukien = { "ten": {$regex: ten, $options: "i" }}
  csdl.collection('nhanvien').countDocuments()
    .then(count => {
      tongsonhanvien = count;
      const trangcuoicung = Math.ceil(tongsonhanvien / sonvmoitrang);
      csdl.collection('nhanvien').find(dieukien)
        .skip((tranghientai - 1) * sonvmoitrang)
        .limit(sonvmoitrang)
        .toArray()
        .then(dsnv => {
          res.render("xemdsnv.ejs", {dsnv, tranghientai, tongsonhanvien, trangcuoicung, ten});
        });
    })
});

router.get('/dangxuat', function(req, res, next) {
  req.session.userId = undefined
  res.redirect('/')
});

module.exports = router;