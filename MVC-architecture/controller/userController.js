import { UserList } from "../model/userModel.js"

export function userHandle(req,res){
    const userData = UserList();
    res.render("user",{users:userData})
}