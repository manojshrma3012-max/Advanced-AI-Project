import proxy from 'express-http-proxy'
export const addheader = (serviceURL)=>{
    return proxy(serviceURL,{
        proxyReqOptDecorator:(proxyReqOpts, srcReq) => {
            proxyReqOpts.headers['x-user-id'] = srcReq.user.userId;
            return proxyReqOpts
        }
    })

}