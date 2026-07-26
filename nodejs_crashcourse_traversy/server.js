import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';
import { dir } from 'console';
const __filename=url.fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
// console.log(__filename);
// console.log(__dirname);
// __filename
// __dirname

//is bundled with node js so no need to use npm install http 
//the below code is used to create anew server on this file

const server=http.createServer(async(req,res)=>{
    try{
        if(req.method==="GET"){
            let filepath;
            if(req.url=='/'){
                filepath=path.join(__dirname,'public','index.html');
        
            }
            else if(req.url==='/about'){
                filepath=path.join(__dirname,'public','about.html');
            }
            else{
                throw new Error('Not Found')
            }
            const data=await fs.readFile(filepath);
            res.setHeader('Content-Type','text/html');
            res.write(data);
            res.end();
        }
        else{
            throw new Error('Method not allowed')
        }
    }
    catch(error){
        res.writeHead(500,{'Content-Type':`text/plain`})
        res.end("<server error>");
    }
    // res.write("Hello world!");
    // res.end();
    //res.end is used to end the stream
    //we are just send ing the text to the frontend just like res.send or res.sendFile;
    //instead of using both write and end methods we can send the response in end res.end("Hello world!") which will puth the text right there on the html file with port 8000;


    //we can also set header values such as content type or authkeys etc other using 
    // res.setHeader('Content-Type',"text/html");
    // res.write("<h1>Hello world!</h1>");
    // res.end();

    //all the se requests and response wea are paassing here are get methods 

    //or we can change it from html to plain so that the plain text is logged on the page
 

    //we can also send a different status code using which will change the status code in the network tab of the website
    // res.statusCode=404;


    // //instead of sending statuscode and other setHeaders seperately we can combine them and send uding the writeHead method
    // res.writeHead(200,{'Content-Type':`text/plain`})
    // res.end("<h1>Hello</h1>");

    //we have seen about response res but when it comes to request try
    // console.log(req.url);
    // console.log(req.method);
});

const port =8000;
server.listen(port,()=>[
    console.log(`server started on port ${port}`)
    //the listen command is used to listen to the specific code on the specific port number
])


// we can use a new script in the package .json file "start":"node server.js" so that every time we use node wun start the server will start instead of using node server.js
//for "start" only we need to use npm start for all other scripts we need to use  "npm run script_nmaexyz"


// import http from 'http';

// const server=http.createServer((req,res)=>{
//     res.writeHead(200,{"content-type":"text/html"});
//     res.write("<b>hi ra phoolmakhana</b>");
//     res.end();
//     console.log(req.url);
//     console.log(req.method);

// })

// server.listen(8000,()=>{
//     console.log("server started");
// });

