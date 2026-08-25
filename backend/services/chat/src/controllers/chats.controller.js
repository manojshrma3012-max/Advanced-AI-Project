import Conversation from '../models/conversations.models.js'
import Chat from '../models/chats.models.js'
export const createConversation = async (req,res)=>{
    try{
        const userID = req.headers['x-user-id']
        console.log('userID',userID)
        const newConversastion = await Conversation.create({
            userId : userID,
        })
        res.status(201).json({
            success : true,
            message : "conversation created successfully",
            conversation : newConversastion
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

export const getConversation = async (req,res)=>{
    try{
        const userID = req.headers['x-user-id']
        const newConversastion = await Conversation.find({
            userId : userID,
        }).sort({updatedAt : -1})
        res.status(200).json({
            success : true,
            message : "conversation found successfully",
            conversation : newConversastion
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}
export const updateConversation = async (req,res)=>{
    const {conversationId,title} = req.body
    try{
        console.log(conversationId,title)
        const updatedConversation = await Conversation.findByIdAndUpdate(conversationId,{
            updatedAt : Date.now(),
            title : title
        },{new : true})
        console.log(updateConversation)
        res.status(200).json({
            success : true,
            message : "conversation updated successfully",
            conversation : updatedConversation
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
        console.log(error)
    }
}

export const saveChat = async (req,res)=>{
    const {role,content,convo,images} = req.body
    console.log(convo)
    try{
        const message = await Chat.create({
            ConversationId : convo,
            role : role,
            content : content,
            images:images
        })
        res.status(201).json({
            success : true,
            message : "message saved successfully",
            message : message
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}
export const getChats = async (req,res)=>{
   
    try{
        const messages = await Chat.find({
            ConversationId : req.params.convoID
        })
        res.status(200).json({
            success : true,
            message : "messages found successfully",
            messages : messages
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : error.message
        })
    }
}
      