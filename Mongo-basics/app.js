const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

const userModel = require("./usermodel");

app.get("/", function (req, res) {
    res.send("Request received for /");
});

app.get('/create',async (req,res)=>{
    // async code mentioned by mongodb walo ne
    let createduser = await userModel.create({
        name: "John Doe",
        email: "kushk733@gmail",
        password: "password123"
    })
    res.send(createduser);
})

app.get("/read", async (req, res) => {
    let users = await userModel.find({name: "John Doe"});
    res.send(users);
})

app.get("/update", async (req, res) => {
     let updateduser = await userModel.findOneAndUpdate(
            { name: "John Doe" },
            { email: "" },
            { new: true }
        );

        res.send(updateduser);
})

app.get("/delete", async (req, res) => {
    let deleteduser = await userModel.findOneAndDelete({ name: "John Doe" });
    res.send(deleteduser);
})


app.listen(3000, function () {
    console.log("Server is running on port 3000");
})