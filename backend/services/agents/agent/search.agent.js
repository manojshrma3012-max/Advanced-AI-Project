


import { searchtool } from "../src/config/tavily.js"

export const search=async (state) => {
try {
const results=await searchtool.invoke({
query: state.prompt})

console.log(results)
return{...state,searchresult:results,
    imageresult : results.images
}


} catch (error) {
}
    return{...state,searchresult:[],
        imageresult:[]
}
}



