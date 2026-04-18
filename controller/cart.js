const getUserCart = (request, response) => {
      const {id} = request.params 
      response.send(`Fetching cart for user with ID: ${id}`)
}

const postUserCart = (request, response) => {
      const {id} = request.params
      response.send(`Adding cart for user with ID: ${id}`)
}

module.exports = {
      getUserCart, 
      postUserCart
}