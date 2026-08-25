import  {TavilySearch} from '@langchain/tavily'
import dotenv from 'dotenv'
dotenv.config()
export const searchtool = new TavilySearch({
    tavilyApiKey: process.env.TAVILY_KEY,
    maxResults:5,
    topic:"general",
    includeImages:true
})