
const jwt=require("jsonwebtoken")
const config=require("../utils/config")
const result=require("../utils/result")

function authUser(req,res,next){
    console.log("login called", req.path);
    
    const allAllowedUrls=['/common/login','/common/all_courses','/student/register'] 
    if (allAllowedUrls.includes(req.url)){
        next()
    }else{
        const token=req.headers.token
        
        if(!token){
            res.send(result.createResult('Token is missing'))
        }
        else{
            try{
            const payload=jwt.verify(token,config.SECRET)
            console.log("payload Auth:", payload);
            
            req.headers.email=payload.email
            req.headers.role=payload.role
            next()


        }catch(ex){
            res.send(result.createResult("token is invalid"))
  

        }
    
    }
}

}


function isAdmin(req, res, next) {
  const role = req.headers.role;
  console.log("current user role: ", role);

  if (role === "ADMIN") {
    return next();
  }
  return res.send(result.createResult("UnAuthorized Access!"));
}

module.exports= {authUser,isAdmin}




























// const jwt = require('jsonwebtoken')

// const config = require('./config')
// const result = require('./result')

// function authUser(req, res, next) {
//     // for every incoming request this middleware will be called
//     const allAllowedUrls = ['/user/register','/user/login', '/user/all_courses']

//     if (allAllowedUrls.includes(req.url)) {
//         next()
//     } else {
//         const token = req.headers.token

//         if (!token) {
//             res.send(result.createResult('Token is missing'))
//         } else {
//             try {
//                 const payload = jwt.verify(token, config.SECRET)

//                 // attach data to request
//                 req.headers.email = payload.email
//                 req.headers.role = payload.role   // ⭐ IMPORTANT

//                 next()
//             } catch (ex) {
//                 res.send(result.createResult('Token is Invalid'))
//             }
//         }
//     }
// }

// function checkAuthorization(req, res, next) {
//     const role = req.headers.role
//     console.log("current user role:", role)

//     if (role === "ADMIN") {   // ⭐ must match DB value
//         return next()
//     }
//     return res.send(result.createResult("UnAuthorized Access!"))
// }

// module.exports = { authUser, checkAuthorization }
