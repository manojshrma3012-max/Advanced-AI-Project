import mongoose from 'mongoose';
const chatSchema = new mongoose.Schema({
    ConversationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Conversation',
     
    },
    role:{
        type:String,
        enum:['user','assistant'],
    },
    content: String,
    images:[String]

},{timestamps:true})
const Chat = mongoose.model('Chat',chatSchema)
export default Chat