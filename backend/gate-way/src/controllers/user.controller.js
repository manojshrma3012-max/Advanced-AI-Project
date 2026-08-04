export const getUserProfile = async (req,res,next)=>{
    try{
        const user = req.user
        res.status(200).json({
            success : true,
            message : "user profile fetched successfully",
            user : user
        })
    } catch(err){
        res.status(500).json({
            success : false,
            message : err.message
        })
    }
}