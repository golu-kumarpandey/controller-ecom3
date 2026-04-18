const express = require("express")
const app = express()
const userRouter = require("./routers/user")
const productRoute = require("./routers/product")
const cartRoute = require("./routers/cart")

app.use("/ecom3user",userRouter)
app.use("/ecom3product",productRoute)
app.use("/ecom3cart", cartRoute)

app.listen(3001, () => {
     console.log("ecom3 server started")
})