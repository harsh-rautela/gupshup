import { createChainedFunction } from "@mui/material"

export const Samplechats=[{
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"John Doe",
    _id:"1",
    groupChat:false,
    members:["1", "2"],
},
{
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"John mon",
    _id:"2",
    groupChat:false,
    members:["1", "2"],
},
]
export const sampleUsers= [
    {
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"John Doe",
    _id:"1"
},
{
    avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"John mon",
    _id:"2"
},
    
]
export const sampleNotifications = [
    {
    sender:{avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"John Doe"},
    _id:"1"
},
{
    sender:{avatar:["https://www.w3schools.com/howto/img_avatar.png"],
    name:"John mon"},
    _id:"2"
},

]
export const sampleMessage = [
    {
    attachments: [
        {
            public_id: "Apple", 
            url: "https://www.w3schools.com/howto/img_avatar.png",
        },
        
    ],
    content: " sample message",
    _id: "apple is red",
    sender: {
        _id: "user._id",
        name: "chaman",
    },
    chat: "chatId",
    createdAt: "2025-07-12T10:41:30.630Z",
},
    {
    attachments: [
        {
            public_id: "Apple 2", 
            url: "https://www.w3schools.com/howto/img_avatar.png",
        },
        
    ],
    content: " sample message",
    _id: "1",
    sender: {
        _id: "1",
        name: "chaman",
    },
    chat: "1",
    createdAt: "2025-07-12T10:41:30.630Z",
},


]
