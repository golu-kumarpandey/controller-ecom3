const getUser =  (request,response) => {
    response.send("Fetching all users")
}

const getuserById =  (request, response) => {
     response.send("Adding a new user")
}

const postUser = (request,response) => {
     response.send("Fetching user with ID: <id>")
}

module.exports = {
    getUser, 
    getuserById, 
    postUser
}
