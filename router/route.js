const express = require('express');
const userController = require('../controllers/userController');

const bookController=require('../controllers/bookcontroller')

const jwtMiddleware=require('../middleware/jwtMiddleware')

const multerConfig=require('../middleware/multerMiddleware')

const adminjwtMiddleware=require('../middleware/adminjwtmiddleware')

const route = express.Router();

route.post('/api/register',userController.userRegister);
route.post('/api/login',userController.userLogin);
route.post('/api/google-login',userController.googleLogin);
route.post('/api/addBook',jwtMiddleware,multerConfig.array('UploadedImages',3),bookController.addBook)
module.exports = route;
route.get('/api/getBooks',jwtMiddleware,bookController.getBooks);
route.get('/api/getHomeBooks',bookController.getHomeBooks);
route.get('/api/viewBook/:id',jwtMiddleware,bookController.viewBook);
route.get('/api/getAllUsers',adminjwtMiddleware,userController.getAllUsers);
route.put('/api/update-admin', adminjwtMiddleware, multerConfig.single('profile'),userController.updateAdmin)
route.get('/api/get-admin', adminjwtMiddleware, userController.getAdmin)
//update user
route.put('/api/update-user', jwtMiddleware, multerConfig.single('profile'),userController.updateUser)
route.put('/api/makePayment',jwtMiddleware,bookController.buyBook)