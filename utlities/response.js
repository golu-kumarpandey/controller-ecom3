
const  handlingErroMessage = (response,statusCode,errmsg) =>{
  response.status(statusCode).json({
     error: true, 
     message:errmsg,
     sucess:false 
  })
} 

const handlingSuccessMessage = (response,statusCode,sucessMessage,data=null) => {
      response.status(statusCode).json({
        error:false, 
        message:sucessMessage, 
        sucess:true, 
        data: data
      })
}

module.exports = { 
    handlingErroMessage,
    handlingSuccessMessage
}