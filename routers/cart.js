const express = require("express")
const route = express.Router() 
const {getUserCart,postUserCart} = require("../controller/cart")

route.get("/:id", getUserCart)

route.post("/:id",postUserCart)

module.exports = route 
