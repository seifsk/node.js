const { write } = require('fs')
const http = require ('http')
const { text } = require('stream/consumers')


const server= http.createServer((req,res)=>{



if (req.url=='/home'){
    res.write('welcome to home page')
}else if (req.url=='/contact'){
        res.write('welcome to contact page')

} else  {res.write('page not found')

}

res.end()


   /* res.statusCode=200
    res.setHeader('content-type','text/html')
res.write('welcome')
res.end()*/
})
server.listen(5000,()=>{console.log('server is running')})