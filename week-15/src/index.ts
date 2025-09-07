import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { ContentModel, UserModel } from "./db";
import { JWt_PASSWORD } from "./config";
import { userMiddleware } from "./middleware";

const app = express();
app.use(express.json());

app.post("/api/v1/signup", (req, res) => {

});

app.post("/api/v1/signin", (req, res) => {

});

app.post("/api/v1/content",userMiddleware, async (req, res) => {
    const link=req.body.link;
    const type=req.body.type;
    await ContentModel.create({
        link,
        type,
        //@ts-ignore
        userId:req.userId,
        tags:[]
    })

    return res.json({
        message:"Content added"
    })

});

app.get("/api/v1/content", userMiddleware,async(req, res) => {
    //@ts-ignore
    const userId=req.userId;
    const content=await ContentModel.find({
        userId:userId
    }).populate("userId","username")
    res.json({
        content
    })
});

app.delete("/api/v1/content", async (req, res) => {
    const ContentId=req.body.contentId;
    await ContentModel.deleteMany({
        ContentId,
        //@ts-ignore
        userId:req.userId
    })
    res.json({
        messag:"deleted"
    })

});

app.post("/api/v1/brain/share", (req, res) => {

});

app.get("/api/v1/brain/:shareLink", (req, res) => {

});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});