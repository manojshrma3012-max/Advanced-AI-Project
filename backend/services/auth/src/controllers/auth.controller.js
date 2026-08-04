
import {getAuth} from 'firebase-admin/auth'
import { firebaseAdmin } from '../config/firebase.js'
import User from '../models/user.model.js'
import redis from '../../../../shared/redis/redis.js'
import crypto from 'crypto'
export const login = async (req,res,next)=>{
    try{
        const {token} = req.body
      const decoded =  await getAuth(firebaseAdmin).verifyIdToken(token)
      const existUser = await User.findOne({firebaseId : decoded.uid})
      if(!existUser){
        const newUser = await User.create({
            firebaseId : decoded.uid,
            name : decoded.name,
            email : decoded.email,
            avatar : decoded.picture
        })
        const sessionID = crypto.randomUUID()
        await redis.set(`session:${sessionID}`, JSON.stringify({
            userId : newUser._id,
            name : newUser.name,
            email : newUser.email,
            avatar : newUser.avatar
        }), 'EX', 60 * 60 * 24 * 7)
        res.cookie('sessionID',sessionID,{
            httpOnly : true,
            secure : false,
            sameSite : 'strict',
            maxAge : 1000 * 60 * 60 * 24 * 7
          
        })
        res.status(201).json({
            success : true,
            message : "user created successfully",
            user : newUser
        })
        return
      } else {
         const sessionID = crypto.randomUUID()
        await redis.set(`session:${sessionID}`, JSON.stringify({
            userId : existUser._id,
            name : existUser.name,
            email : existUser.email,
            avatar : existUser.avatar
        }), 'EX', 60 * 60 * 24 * 7)
        res.cookie('sessionID',sessionID,{
            httpOnly : true,
            secure : false,
            sameSite : 'strict',
            maxAge : 1000 * 60 * 60 * 24 * 7
        })
        res.status(200).json({
            success : true,
            message : "user found successfully",
            user : existUser
        })
      }

    }
    catch(err){
        next(err)
    }
}
export const logout = async (req,res,next)=>{
    try{
        const sessionID = req.cookies.sessionID
        await redis.del(`session:${sessionID}`)
        res.clearCookie('sessionID')
        res.status(200).json({
            success : true,
            message : "user logged out successfully"
        })
    }
    catch(err){
        next(err)
    }
}