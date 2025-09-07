import { NextFunction,Request,Response } from "express";
import jwt from "jsonwebtoken";
import { JWt_PASSWORD } from "./config";

export const userMiddleware=(req:Request,res:Response,next:NextFunction)=>{
    const header=req.headers["authorisation"];
    const decoded = jwt.verify(header as string,JWt_PASSWORD)
    if(decoded){
        //@ts-ignore
        res.userId=decoded.id;
        next()
    } else {
        res.status(403)
    }
}