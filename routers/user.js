const express = require("express")
const route  =  express.Router()
const {getUser, getuserById, postUser}  = require("../controller/user")

route.get("/", getUser) 

route.post("/", getuserById)

route.get("/:id", postUser)

module.exports =  route
