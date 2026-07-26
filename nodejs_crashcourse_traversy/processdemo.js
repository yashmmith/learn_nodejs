// process is a gloabl object 
console.log(process);
console.log(process.argv);//can create cli with this
//if we wtiee processdemo.js import -s will add -s to process to access it we can take 
console.log(process.argv[2]);

//processs.env-will give system specifications
console.log(process.env);
//eg
console.log(process.env.LOGNAME);

console.log(process.pid);//gives current node process id

console.log(process.cwd());//current working directory

//title
console.log(process.title);

console.log(process.memoryUsage());

console.log(process.uptime());//time from when we run the command to the script wxecuting

process.on('exit',(code)=>{
    console.log(`aboutto exit with ${code}`);
})

process.exit(0);//sucess
process.exit(1);//bad