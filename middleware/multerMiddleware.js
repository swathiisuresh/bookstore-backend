// 1. import multer
const multer = require('multer')

// 2. setup of destination and filename
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads') //manually create uploads folder
  },
  filename: function (req, file, cb) {
    // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, `IMG-${file.originalname}`)
  }
})

//file filter creation
function fileFilter (req, file, cb) {

  // The function should call `cb` with a boolean
  // to indicate if the file should be accepted

  if(file.mimetype == 'image/png' || file.mimetype == 'image/jpeg' || file.mimetype == 'image/jpg'){
    cb(null, true) // To accept the file pass `true`, like so:
  }
  else{
    cb(null, false) // To reject this file pass `false`, like so:

    // You can always pass an error if something goes wrong:
    return cb(new Error(`I dont have a clue!`))
  }
}


const multerConfig = multer({ 
    storage,
    fileFilter
})

module.exports = multerConfig
