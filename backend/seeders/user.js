import { User } from "../models/User.js";
import  {faker}    from "@faker-js/faker"
const createUser = async (numUser)=>{
    try{ 
        const usersPromise = [];
        for(let i = 0; i<numUser;i++){
            const tempUser =  User.create({
                name:faker.person.fullName(),
                username:faker.internet.username(),
                bio: faker.lorem.sentence(),
                password: "password",
                avatar: {
                    url: faker.image.avatar(),
                    public_id: faker.system.fileName(),
                }
            });
            usersPromise.push(tempUser);
        }
        await Promise.all(usersPromise);
    } catch(error){
        console.log(error);
        process.exit(1)
    }
}