const jwt=require('jsonwebtoken')
const SECRET_KEY='your-secret-key'

function authenticateToken(req,res,next){
    const authHeader=req.headers.authorization

    if(!authHeader) return res.json({message:'Access token missing'})
    
    const token=authHeader.split(' ')[1]
    try{
        const decoded=jwt.verify(token,SECRET_KEY)
        req.user=decoded
        next()
    }catch(err){
        res.json({message:'Invalid or expired token'})
    }
}

module.exports=authenticateToken