import redis from '../../../shared/redis/redis.js'

export const authmiddleware = async (req,res,next)=>{
    try{
        const sessionID = req.cookies.sessionID
        if(!sessionID){
            return res.status(401).json({
                success : false,
                message : "unauthorized"
            })
        }
        const sessionData = await redis.get(`session:${sessionID}`)
        if(!sessionData){
            return res.status(401).json({
                success : false,
                message : "Session expired"
            })
        }
        req.user = JSON.parse(sessionData)
        next()
    }
    catch(err){
        res.status(500).json({
            success : false,
            message : err.message
        })
    }
}