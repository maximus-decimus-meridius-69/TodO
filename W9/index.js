// import { createServer } from 'http'
// const server=createServer((req,res)=>{
//     res.end('Hello Wvhnsdorld')
// })
// server.listen(3000)


// const os=require('os')
// console.log('OS platform:',os.platform())
// console.log('OS architecture:',os.arch())
// console.log('Total memory:',os.totalmem())
// console.log('Free memory:',os.freemem())
// console.log('Home Directory:',os.homedir())
// console.log('Uptime:',os.uptime())
// console.log('OS Type:',os.type())

const path=require('path')
const filePath='./bob.txt'
console.log('File Name: ',path.basename(filePath))
console.log('Directory Name: ',path.dirname(filePath))
console.log('File Extension: ',path.extname(filePath))

// import EventEmitter from 'events'
// const eventEmitter=new EventEmitter()

// eventEmitter.on('greet',(name)=>{
//     console.log(`Hello, welcome to events ${name}`)
// })

// eventEmitter.emit('greet',"Bob")