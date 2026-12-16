var express = require('express');
var ChenDulieu = express.Router();

let { MongoClient } = require('mongodb-legacy');
let client = new MongoClient('mongodb://127.0.0.1')
let csdl = client.db('quanlysach')

//===== localhost:300/them =========================================
ChenDulieu.route('/')
.get(function (req, res, next) {
  res.render('themnv.ejs');
})
.post(function (req, res, next) {
  let sampleFile, uploadPath;
  if (!req.files || Object.keys(req.files).length === 0) {
    csdl.collection('nhanvien')
      .insertOne({ "ten": req.body.txtTen, 
        "tuoi": req.body.txtTuoi})
      .then(ketqua => { res.redirect('/')})
      .catch(loi => { res.end('ko chen duoc: ' + JSON.stringify(ketqua)) })
    return
  }

  sampleFile = req.files.sampleFile;
  uploadPath = 'public/hinhnhanvien/' + sampleFile.name;
  sampleFile.mv(uploadPath, function(err){
    if (err) return res.status(500).send(err);

  })
  csdl.collection('nhanvien')
      .insertOne({ "ten": req.body.txtTen, 
        "tuoi": req.body.txtTuoi,
      "hinh": sampleFile.name })
      .then(ketqua => { res.redirect('/')})
      .catch(loi => { res.end('ko chen duoc: ' + JSON.stringify(ketqua)) })
});

module.exports = ChenDulieu;