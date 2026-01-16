require('dotenv').config();

const express = require('express')
const cors = require ('cors');
require('./config/db')
const route = require('./router/route');
const appMiddleware = require('./middleware/appMiddleware');

const bookStoreServer =  express();
bookStoreServer.use(cors())
bookStoreServer.use(express.json())
bookStoreServer.use(appMiddleware)
bookStoreServer.use(route);
bookStoreServer.use('/uploads',express.static('./uploads'))
const PORT = process.env.PORT || 3000;  
bookStoreServer.listen(3000,()=>{
    console.log(`Book Store Server is running on port ${PORT}`);
})

