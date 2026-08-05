import {Router} from 'express'
import * as chatController from '../controllers/chats.controller.js'
const ChatRouter = Router()
ChatRouter.get('/create-convo',chatController.createConversation)
ChatRouter.get('/get-convo',chatController.getConversation)
ChatRouter.put('/update-convo',chatController.updateConversation)
ChatRouter.post('/create-chat',chatController.saveChat)
ChatRouter.get('/get-chats/:convoID',chatController.getChats)
export default ChatRouter
