
const getProduct = (request,response) => {
    response.send("Fetching all product")
}

const postProduct = (request,response) => {
    response.send( "Adding a new product")
}

const getProductById = (request,response) => {
        response.send( "Fetching product with ID: <id>")
}

module.exports = {
    getProduct, 
    postProduct, 
    getProductById
}
