import mongoose from "mongoose"
const connectDb = (url)=>{
    mongoose.connect(url,{dbName:"Gupshup"}).then(()=>{console.log("Database successfully connected")}).catch((e)=>{
        throw e;
    })

}
export {connectDb};