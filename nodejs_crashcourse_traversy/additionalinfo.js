// import http from 'http';
// //is bundled with node js so no need to use npm install http 
// //the below code is used to create anew server on this file

// const server=http.createServer((req,res)=>{
//     // res.write("Hello world!");
//     // res.end();
//     //res.end is used to end the stream
//     //we are just send ing the text to the frontend just like res.send or res.sendFile;
//     //instead of using both write and end methods we can send the response in end res.end("Hello world!") which will puth the text right there on the html file with port 8000;


//     //we can also set header values such as content type or authkeys etc other using 
//     // res.setHeader('Content-Type',"text/html");
//     // res.write("<h1>Hello world!</h1>");
//     // res.end();

//     //all the se rewuests and response wea are paassing here are get methods 

//     //or we can change it from html to plain so that the plain text is logged on the page
 

//     //we can also send a different status code using which will change the status code in the network tab of the website
//     // res.statusCode=404;

//     // //instead of sending statuscode and other setHeaders seperately we can combine them and send uding the writeHead method
//     res.writeHead(505,{'Content-Type':`text/html`})


//     res.end("<h1>Hello</h1>");
// });

// const port =8000;
// server.listen(port,()=>[
//     console.log(`server started on port ${port}`)
//     //the listen command is used to listen to the specific code on the specific port number
// ])


// // import http from 'http';

// // const server=http.createServer((req,res)=>{
// //     res.write("Hi Ra phulmaknana");
// //     res.end();
// // })

// // server.listen(8000,()=>{
// //     console.log("server started");
// // });
// i Dint mention the method like i would generally in the app.get or app.post express here but the network call is going out when i inspect it in the console is it default and why is it set to get
// Show less
// 8:30 PM
// Good question — this is about HTTP defaults, not something Node or your code is choosing on your behalf.

// Why it shows up as GET

// The method you see in the Network tab isn't decided by your server code at all — it's decided by the client that initiates the request. When you type a URL into the browser address bar (or just hit refresh, or click a link), the browser's default behavior is to send a GET request. That's a browser convention, not a Node.js or http module thing.

// Your http.createServer((req, res) => {...}) callback runs for every incoming request, regardless of method. Right now your code doesn't check req.method at all — it just always runs the same res.writeHead(...) and res.end(...) logic no matter what. So even if a POST request came in, you'd get the exact same <h1>Hello</h1> response.

// This is exactly the gap that Express's app.get() / app.post() fill in for you — they're routing helpers that say "only run this handler if req.method === 'GET' (or POST, etc.) and the URL matches." With the raw http module, there's no router, so you'd have to do that check yourself:

// javascript
// const server = http.createServer((req, res) => {
//     if (req.method === 'GET') {
//         res.writeHead(200, {'Content-Type': 'text/html'});
//         res.end("<h1>Hello (GET)</h1>");
//     } else if (req.method === 'POST') {
//         res.writeHead(200, {'Content-Type': 'text/html'});
//         res.end("<h1>Hello (POST)</h1>");
//     } else {
//         res.writeHead(405); // Method Not Allowed
//         res.end();
//     }
// });
// So to directly answer: yes, GET is the default for browser navigation/refresh, not a default Node sets. If you used something like Postman, curl, or fetch() with method: 'POST', you'd see POST in the network tab instead — and your current server would respond identically because it isn't checking.

// One unrelated thing worth flagging: you've got res.writeHead(505, ...) — 505 is "HTTP Version Not Supported," which is an unusual status to hard-code for a normal success response. You probably meant 200 (or were experimenting with status codes per your earlier comment about 404) — just didn't want you to ship that to the network tab and wonder why every request shows as a server error later.