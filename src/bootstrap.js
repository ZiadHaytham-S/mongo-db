import express from 'express'
import { NODE_ENV, port } from '../config/config.service.js';
import { authenticatedDB } from './DB/connection.db.js';
import { authorRouter, bookRouter, logsRouter } from './modules/index.js';
async function bootStrap() {
    const app = express();
    app.use(express.json());
    

    //DB 
    await authenticatedDB()

    // router
    app.use('/collection' , bookRouter)
     app.use("/authors", authorRouter);
    app.use("/logs", logsRouter);
    // handling Error
    app.use((error,req,res,next)=>{
        const status = error.cause?.status ?? 500;
        return res.status(status).json({
            error ,
            error_message : status == 500 && NODE_ENV == 'production' ?  'something went worng' : error.message ?? `something went worng`,
            stack: NODE_ENV == "development" ? error.stack : undefined
            
        })  
    })
    // invalid routing
    app.use('{/*dummy}' , (req,res,next)=>{
        return res.status(404).json({message : `Application Invalid Routing`})
    })
    app.listen(port , ()=>{
        console.log(`Server Is Runing on port ${port} ✈️`);
    })
}
export default bootStrap