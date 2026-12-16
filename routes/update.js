var express = require('express');
var CapNhatDulieu = express.Router();

let { ObjectId, MongoClient } = require('mongodb-legacy');
let client = new MongoClient('mongodb://127.0.0.1')
let csdl = client.db('quanlysach')
console.log('Update data')


CapNhatDulieu.get('/:maso', function (req, res, next) {
  csdl.collection('nhanvien')
  .findOne({ "_id": new ObjectId(req.params.maso)})
  .then(nv =>{
    res.render('suanv.ejs', {nv});
  })
});
CapNhatDulieu.route('/')
.post(function (req, res, next) {
  let sampleFile, uploadPath;
  if (!req.files || Object.keys(req.files).length === 0) {
    csdl.collection('nhanvien')
        .updateOne({ "_id": ObjectId.createFromHexString(req.body.txtID) }, 
          { $set: { "ten": req.body.txtTen,
                    "tuoi": req.body.txtTuoi } })
        .then(ketqua => { res.redirect('/'); })
        .catch(loi => { res.end('ko sua duoc: ' + JSON.stringify(loi)) })
  return  
  }
  sampleFile = req.files.sampleFile;
  uploadPath = 'public/hinhnhanvien/' + sampleFile.name;
  sampleFile.mv(uploadPath, function(err) {
    if (err) return res.status(500).send(err);
    csdl.collection('nhanvien')
      .updateOne({ "_id": ObjectId.createFromHexString(req.body.txtID) },
        { $set: { "ten": req.body.txtTen, 
          "tuoi": req.body.txtTuoi, 
          "hinh": sampleFile.name }})
        .then(ketqua => { res.redirect('/'); })
        .catch(loi => { res.end('ko sua duoc: ' + JSON.stringify(loi)) })
  });
});

module.exports = CapNhatDulieu;