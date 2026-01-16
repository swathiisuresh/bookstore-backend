const jwt = require('jsonwebtoken')
const adminjwtMiddleware = (req, res, next) => {
    console.log("inside admin jwt middleware");
    console.log(req.headers.authorization.slice(7));
    try {
        const token = req.headers.authorization.slice(7)
        const jwtVerification = jwt.verify(token, process.env.jwtKey)
        console.log(jwtVerification); // {userMail: '...@gmail.com', role: 'admin', iat : 3653765234 }
        req.payload = jwtVerification.userMail
        if (jwtVerification.role == "admin") {
            next();
        }else{
            res.status(403).json("Authorization error..only for admins")
        }
    }
    catch (err) {
        res.status(402).json("Autherization error" + err)
    }

    
}
module.exports = adminjwtMiddleware;

