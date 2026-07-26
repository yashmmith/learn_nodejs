import http from 'http';
import url from 'url';
import path from 'path';
import fs from 'fs/promises'
const port=8000;
const __filename=url.fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
const server=http.createServer(async(req,res)=>{
    // res.setHeader("content-type","text/html");
    // res.statusCode=404;
    // console.log(req.url);
    // console.log(req.method);
    try{
        if(req.method=="GET"){
            let filepath;
            if(req.url==="/"){
                filepath=path.join(__dirname,'public','index.html');
                
    }
    else if(req.url==="/about"){
    filepath=path.join(__dirname,'public','about.html');
    }
    else{
        throw new ERROR("Not Found");
    }
    const data=await fs.readFile(filepath);
    res.writeHead(200,{'content-type':'text/html'})
    res.end(data);
        }
        else{
            throw new ERROR("Other methods not allowed");
        }
        
    }

    catch(err){
        res.writeHead(500,{'content-type':'application/json'});
        res.end("Error");
    }
    

});
server.listen(port,()=>console.log(port,"server running "))