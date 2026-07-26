//node js is an opensource js runtime environment  that allows js to run on the local server and not on the browser 
//uses googles v8 engine used for serverside and networking apis
//takes js out of the browser and adds some aditional features like file expolration and newtork calls apis and also path
//modern alternatives include dino and also bun js
//node js is popular ,scalable and also fast due to its architecture and also v8 engine
//js is written in cpp it is later converted to assembly and then to machine code using the chromium v8 engine
//we can run a node js fkle using 'node filename' even if we ignore the .js extention we can still run the code

//course structure 
//what is node how does it work 
//installation ,setup,package.json,npm 
//modules commonjs and es modules
//http module req res routing and server json/html
//custom middleware 
//other core modules like fs ,path,url,events,processs,os

//node uses v8 js engine like google chrome written in cpp converts js code to machine code 
//node js is non blocking it doesent wait for io operations network calls,fs operatiosn ,os operations 
//node uses events and callbacks to use this 
//node js is single threaded only one task at a tilme no parellel tasks
//it uses event (request->callback->event queue->operation complete)
//node is used for building apis restful,server rendered apps
//also used for realtime apps,microservices ,clis ,bots ,web scraping,webservers 
//node js is not good for cpu intensive tasks as it is single threaded and does serverside rendering 


//node repl ->used to experiment with js in terminal use node to enter and use .exit to exit
//console.log("Hello world");-> use node index.js to run this file 
//use npm init -y if you want no questions asked else use npm init and give the details manually also lisence ="MIT";
//in node there is no window but there is a global object which contains apis like set interval and timeout which are a part of the browser engine but they are made available in Node use console.log(global);
//also there is no dom here so no document instead we have process console.log(process)
// console.log(global);
//we can use some methods on this global onject they are --dirname,__filename,console,exports,clearinterval,cleartimeour,
//global,modules,process,require(),setinterval,settimeour etc
// console.log(process);


//to import stuff from utils.js file using common js syntax use 
// const generatern=require('./utils')
// console.log(`Random number:${generatern()}`);
//the baove is a default export 
// const {generatern,name}=require('./utils');
// console.log(generatern());
// console.log(name);
//this is the above way to import multiple objects form the common js module not the default export



//for es modules we can either name the files with mjs extention or also add "type":"module" in the package.json file
// import name from './esmodulesimportexport.js';
// console.log(name);
//the above is for default import for multipe import use =
// import {name,greet} from './esmodulesimportexport.js';
// console.log(name);
// console.log(greet());
// the curly {} are necessary to import multipe objects from the other file
//  export default name;
//use this for es modules default exports
//for multiple import put export in front of the object 
//or use export{xyz,abc,123} for multipe functions ;
//we can export the default along with one other multiple function using export default name ; export {name1};
//we can then import it using both the syntax import name,{name1} from './xyz.js'



//now we will learn about http in the server.js module


//now we will install nodemon which will help us restart the full server every time we make changes to the server
//we can use the command npm install nodemon  and it is documented on the npm registry and fo rthis nodemon we are going to install it as a dev dependency ie (dependencies that are not important in the production of the project for that use npm install -D nodemon or "shortcut":npm i -D nodemon).
//as soon as u intall nodemon it will create node modules folder which takees care of all the packages we have and also and this nodemon has its own dependencies which have their own dependencies 
//as soon ak u open package-json u can see a new section called devdependencies 
//if we installed it without -D it would have created normal dependency section 
//we do not push these node modules to git hub if we run npm install command it will install all dev and normal dependencies we use the .gitignore file to prevent the node modules to go into the github
//now we can replace the start script to start:nodemon index.js and the nodemon will start using npm start 
//this will make the nodemon to check for constant updates and make changes reflect on the screen as soon as possible


//the environment variables are the variables on the system that con be accessed using the .env command
//we can create one in node using .env file add button we generally do not push this to the git as it comtains api keys and sensitive information so we include it in the .gitignore file
//let us put "port:8080" on the .env file 
//we need to change start script to "node --end-file=.env server.js"
//and instead of setting the port to 3000 by defauklt we can access the port number on the .env file in other files using "const port=process.env.port" and then manually restart the server to run on a different port;
//we can access this process.env.xyz on any file of the folder


//in the postman extention of the vs code we can put yhe localhost address http://localhost:8000/ and select the request type along with the body and headers 
// const server=http.createServer((req,res)=>{
//     try{
//         if(req.method==="GET"){
// if(req.url=='/'){
//         res.writeHead(200,{'Content-Type':`text/html`})
//         res.end("<h1>Homepage</h1>");
//     }
//     else if(req.url==='/about'){
//         res.writeHead(200,{'Content-Type':`text/html`})
//         res.end("<h1>about</h1>");
//     }
//     else{
//         res.writeHead(404,{'Content-Type':`text/html`})
//         res.end("<h1>not foundt</h1>");
//     }
//         }
//         else{
//             throw new Error('Method not allowed')
//         }
//     }
//     catch(error){
//         res.writeHead(500,{'Content-Type':`text/plain`})
//         res.end("<server error");
//     }
// })
// the above code checks for all the methods and the route of the request responds accordingly




// import http from 'http';
// import fs from 'fs/promises';
// import url from 'url';
// import path from 'path';
// import { dir } from 'console';
// const __filename=url.fileURLToPath(import.meta.url);
// const __dirname=path.dirname(__filename);
// console.log(__filename);
// console.log(__dirname);
// __filename
// __dirname

//is bundled with node js so no need to use npm install http 
//the below code is used to create anew server on this file

// const server=http.createServer(async(req,res)=>{
//     try{
//         if(req.method==="GET"){
//             let filepath;
//             if(req.url=='/'){
//                 filepath=path.join(__dirname,'public','index.html');
        
//             }
//             else if(req.url==='/about'){
//                 filepath=path.join(__dirname,'public','about.html');
//             }
//             else{
//                 throw new Error('Not Found')
//             }
//             const data=await fs.readFile(filepath);
//             res.setHeader('Content-Type','text/html');
//             res.write(data);
//             res.end();
//         }
//         else{
//             throw new Error('Method not allowed')
//         }
//     }
//     catch(error){
//         res.writeHead(500,{'Content-Type':`text/plain`})
//         res.end("<server error");
//     }
// })
//this above code checks for the path then checks for the filepath in the folder and for each file path loads the data on the screen from the file 
//this is similar to res.sendfile in express




// server2.js
// import {createServer} from 'http';
// const port =process.env.port;
// const users=[
//     {id:1,name:"jhon doe"},
//     {id:2,name:"jhon snow"},
//     {id:3,name:"jhon lielow"}
// ];

// const server=createServer((req,res)=>{
//     if(req.url==='/api/users'&& req.method==="GET"){
//         res.setHeader('Content-Type','application/json')
//         res.write(JSON.stringify(users));
//         res.end();
//     }
//     else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method==="GET"){
//         const id=req.url.split("/")[3];
//         const user=users.find((user)=>{
//             user.id===parseInt(id);
            
//         })
//         if(user){
//         res.writeHead(200, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify(user));
//         }
//         else{
//             res.writeHead(400, {'Content-Type': 'application/json'});
//             res.end(JSON.stringify({message:"usernot found"}));
//         }
//     } else {
//         res.writeHead(404, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify({message: 'Route not found'}));
//     }        
// });

// server.listen(port,()=>{
//     console.log("Server is running ");
// })
//we are sending this data of users  to the specific route and we can test it at postman


//middleware is any code that has access to the req res and nest function which can call the next functiona and modify the req,res objects of the function 
//Here down below the logger function is the middleware which prints the url and method and then runs the next which is passed in the ()=>{} format
// import {createServer} from 'http';
// const port =process.env.port;
// const users=[
//     {id:1,name:"jhon doe"},
//     {id:2,name:"jhon snow"},
//     {id:3,name:"jhon lielow"}
// ];


// //logger middleware
// const logger=(req,res,next)=>{
//     console.log(`${req.method},${req.url}`)
//     next();

// }

// const server=createServer((req,res)=>{
//     logger(req,res,()=>{
// if(req.url==='/api/users'&& req.method==="GET"){
//         res.setHeader('Content-Type','application/json')
//         res.write(JSON.stringify(users));
//         res.end();
//     }
//     else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method==="GET"){
//         const id=req.url.split("/")[3];
//         const user=users.find((user)=>{
//             user.id===parseInt(id);
            
//         })
//         if(user){
//         res.writeHead(200, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify(user));
//         }
//         else{
//             res.writeHead(400, {'Content-Type': 'application/json'});
//             res.end(JSON.stringify({message:"usernot found"}));
//         }
//     } else {
//         res.writeHead(404, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify({message: 'Route not found'}));
//     } 
//     })       
// });

// server.listen(port,()=>{
//     console.log("Server is running ");
// })






//exploring the fs module
//fsdemo.js

//pathdemo.js

// now we will look at os demo 
// in osdemo.js

//we will learn about the url using url demo.js


//processdemo.js



// a socket is connected b/w client-server and data is sent in the form of packets 
// which are later recieved by both the parties in the form of chunks (packets)
//each application or program on the pc has a specific port number which is accessed to send the particular info to that specific port itself
//buffer is a temporary storage for a chunk of data that is being transfered from one place to another
//the buffer is filled with data then passed along ,transfer small chunks of data at a timime as soon as the first datapacket arrives we can start using that
//streams are used before sending it into the buffer a nd can be created to transfer data and increase performance
//writable streams allow node js to write data to a stream and 
//readable does trhe same for reading ,a duplex can read and write both at the same time
//to create readable stream 


//streams are discussed in the fs section
