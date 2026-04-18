const { handlingErroMessage,handlingSuccessMessage} = require("../utlities/response")


const getUserCart = (request, response) => {
    try{
       const {id} = request.params 
       if(id > 10){
            throw new Error("id not found");
       }
       const message = `Fetching cart for user with ID: ${id}`
      handlingSuccessMessage(response,200,message)

    }catch(error){
       handlingErroMessage(response,400,error.message)
      
    }
}

const postUserCart = (request, response) => {
   try{
      const {id} = request.params
      if(id > 10){
            throw  new Error ("id not found")
      }
      const message = `Adding cart for user with ID: ${id}`
      handlingErroMessage(response, 200, message )

   }catch(err){
      handlingErroMessage(response,400,err.message)
   }
     
}

module.exports = {
      getUserCart, 
      postUserCart
}