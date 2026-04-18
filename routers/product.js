const express = require("express")
const route = express.Router()
const {getProduct, getProductById, postProduct} =  require('../controller/product')

route.get("/", getProduct) 

route.get("/:id", getProductById) 

route.post("/", postProduct)

module.exports = route