import mongoose,{Schema,Types,model} from "mongoose"
 const requestSchema = new Schema({
    status:{
        type: String,
        default: "pending",
        enum: ["pending","accepted","rejected"],
    },
    sender: {
        type: Types.ObjectId,
        ref: "User",
        required: true,
    },
    receiver:{
            type: Types.ObjectId,
            ref: "User",
            required: true,
    },
    attachments: [{
        public_id: {
            type: String,
            required: true,
        },
        url:{
            type: String,
            required: true,
        }
    }]
 },{timestamps:true})
 export const Request  =  model("Request",requestSchema);