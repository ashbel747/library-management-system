import { Request, Response } from "express";
import { register, login } from "../services/UserService";
import { IUser } from "../models/User";
import { IUserModel } from "../daos/UserDao";
import { InvalidUsernameOrPasswordError } from "../utils/LibraryErrors";

async function handleRegister(req:Request, res:Response){
    const user:IUser = req.body;

    try{
        const registeredUser = await register(user);

        res.status(201).json({
            message: "User created!",
            user: {
                _id: registeredUser.id,
                type: registeredUser.type,
                firstName: registeredUser.firstName,
                lastName: registeredUser.lastName,
                email: registeredUser.email
            }
        })
    } catch(error:any){
        if(error.message.includes("E11000 duplicate key error collection")){
            res.status(409).json({message: "User with email already exists", error:error.message});
        }else {
            res.status(500).json({
                message: "Unable to register user", error:error.message
            })
        } 
    }
}

async function handleLogin(req:Request, res:Response){
    const credentials = req.body;

    try{
        const LoggedIn:IUserModel = await login(credentials);

        res.status(200).json({
            message: "User logged in successfully",
            user: {
                _id: LoggedIn._id,
                type: LoggedIn.type,
                firstName: LoggedIn.firstName,
                lastName: LoggedIn.lastName,
                email: LoggedIn.email
            }
        })
    }catch(error:any){
        if(error instanceof InvalidUsernameOrPasswordError){
            res.status(401).json({message: "Unable to login User at this time", error:error.message});
        }else{
            res.status(500).json({message:"Unable to login user", error:error.message});
        }
        
    }
}

export default {handleRegister, handleLogin};