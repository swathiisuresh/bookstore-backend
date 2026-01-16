const jwt = require('jsonwebtoken')

const jwtMiddleware = (req,res,next)=>{
    console.log("Inside jwt middleware");
    console.log(req.headers.authorization.slice(7));
    try{
        const token = req.headers.authorization.slice(7)
        const jwtVerification = jwt.verify(token,process.env.jwtKey)
        console.log(jwtVerification); // {userMail: '...@gmail.com', role: 'Bookstore user', iat : 3653765234 }
        req.payload = jwtVerification.userMail
    }
    catch(err){
        res.status(402).json("Autherization error"+err)
    }
    
    next();
}
module.exports=jwtMiddleware;