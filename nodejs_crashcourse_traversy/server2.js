import {createServer} from 'http';
const port =process.env.port;
const users=[
    {id:1,name:"jhon doe"},
    {id:2,name:"jhon snow"},
    {id:3,name:"jhon lielow"}
];


//logger middleware
const logger=(req,res,next)=>{
    console.log(`${req.method},${req.url}`)
    next();

}

const createuserhandler=(req,res)=>{
    let body='';
    req.on('data',(chunk)=>{
        body+=chunk.toString();
    })
    req.on('end',()=>{
        const newUser=JSON.parse(body);
        users.push(newUser);
        res.statusCode=201;
        res.write(JSON.stringify(newUser));
        res.end();
        })
}

const server=createServer((req,res)=>{
    logger(req,res,()=>{
if(req.url==='/api/users'&& req.method==="GET"){
        res.setHeader('Content-Type','application/json')
        res.write(JSON.stringify(users));
        res.end();
    }
    else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method==="GET"){
        const id=req.url.split("/")[3];
        const user=users.find((user)=>{
            user.id===parseInt(id);
            
        })
        if(user){
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(user));
        }
        else{
            res.writeHead(400, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({message:"usernot found"}));
        }
    } 
    else if(req.url==="/api/users" && req.method==="POST"){
        createuserhandler(req,res);
    }
    
    else {
        res.writeHead(404, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({message: 'Route not found'}));
    } 
    })       
});

server.listen(port,()=>{
    console.log("Server is running ");
})