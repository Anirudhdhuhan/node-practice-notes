import { usersList } from "../model/userModel.js"; // .js alag se lagaana padta hai yaha bhi

export function handleUsers(req,res){
    const usersData = usersList();
    res.render("user",{users:usersData})
    }