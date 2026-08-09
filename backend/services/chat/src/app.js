import express from 'express';
import ChatRouter from './routes/chats.routes.js';
const app = express();
app.use(express.json());
app.use('/',ChatRouter)
export default app;


