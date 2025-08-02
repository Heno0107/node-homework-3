const http = require('http')
const fs = require('fs')

const server = http.createServer(function(request , response) {
    switch(request.url) {
        case '/about' :
            fs.readFile(__dirname + '/html/about.html' , 'utf-8' , (err , data) => {
                if(err) {
                    response.write(JSON.stringify(err))
                } else {
                    response.write(data)
                }
                response.end()
            });
        case '/home' :
            fs.readFile(__dirname + '/html/home.html' , 'utf-8' , (err , data) => {
                if(err) {
                    response.write(JSON.stringify(err))
                } else {
                    response.write(data)
                }
                response.end()
            });
        case '/other' :
            fs.readFile(__dirname + '/html/other.html' , 'utf-8' , (err , data) => {
                if(err) {
                    response.write(JSON.stringify(err))
                } else {
                    response.write(data)
                }
                response.end()
            });
        case '/products' :
            fs.readFile(__dirname + '/html/products.html' , 'utf-8' , (err , data) => {
                if(err) {
                    response.write(JSON.stringify(err))
                } else {
                    response.write(data)
                }
                response.end()
            });
        case '/users' :
            fs.readFile(__dirname + '/html/users.html' , 'utf-8' , (err , data) => {
                if(err) {
                    response.write(JSON.stringify(err))
                } else {
                    response.write(data)
                }
                response.end()
            });
    }
})

server.listen(4000 , (err) => {
    if(err) {
        console.error(err)
    }
    console.log('Server is running')
})