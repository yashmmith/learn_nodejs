import {EventEmitter} from "events";
//great for building real time apps so we can create custom events and listen for them 
// we can also listen to built in events


const myemitter=new EventEmitter();
function greethandler(name){
    console.log("Hello worls",name);
}
function goodbyehandler(name){
    console.log("goodbywe",name);
}

//register eventlisteners
//on greet event we are calling the greet handler 
// on the goodbye vent we are going to call the good bye handler 
myemitter.on("greet",greethandler);
myemitter.on("goodbye",goodbyehandler);

//emit events
myemitter.emit('greet','jhon');
myemitter.emit('goodbye','lolo');

//error handling
myemitter.on('error',(err)=>{
    console.log(err,"Has occoured");
})

myemitter.emit('error',new Error("sometingi went wroonf"));



// This is a great next module to pair with http, since under the hood, http.createServer and request/response objects are themselves built on this exact EventEmitter pattern — the req.on('data', ...) you used last message is this same mechanism.
// Let me walk through your file line by line.
// The import
// javascriptimport {EventEmitter} from "events";
// events is one of Node's built-in core modules (same category as http, fs, path — bundled with Node, no npm install needed). You're using a named import (curly braces) because EventEmitter is exported as a named export from that module, not a default export. This connects directly to what you learned in your ES modules notes — no default export here, so no braces-free import is possible.
// Creating an emitter instance
// javascriptconst myemitter = new EventEmitter();
// EventEmitter is a class — you're instantiating it with new, just like you'd do new Date() or new Map(). This instance, myemitter, becomes your own personal event hub: a thing you can both emit events from and listen for events on. Nothing happens just by creating it — it's an empty event system until you register listeners.
// Defining handler functions
// javascriptfunction greethandler(name){
//     console.log("Hello worls",name);
// }
// function goodbyehandler(name){
//     console.log("goodbywe",name);
// }
// These are just regular named functions — nothing event-specific about them yet. They take a name parameter because you're planning to pass data when the event fires. The "event" part only comes in once you attach these functions to specific event names, which is the next step.
// Registering listeners
// javascriptmyemitter.on("greet", greethandler);
// myemitter.on("goodbye", goodbyehandler);
// .on(eventName, callback) says: "whenever an event called 'greet' is emitted on this emitter, run greethandler." This is registration, not execution — at this point, neither handler has run yet. You're just telling myemitter what to do if and when those named events happen later. The event name ("greet", "goodbye") is just a string you made up — it's not a reserved keyword, you could call it "banana" and it would work identically.
// This is the exact same .on() you already used with streams (req.on('data', ...)) — req and res are themselves EventEmitters internally. So you're not really learning a new API, you're seeing the API that was powering your http code all along.
// Emitting events
// javascriptmyemitter.emit('greet', 'jhon');
// myemitter.emit('goodbye', 'lolo');
// .emit(eventName, ...args) is what actually triggers the listener(s) registered for that name, synchronously, right then and there. Any arguments after the event name get passed straight into the handler function. So myemitter.emit('greet', 'jhon') calls greethandler('jhon') immediately — that's why name shows up as 'jhon' inside greethandler. Order matters here: you must call .on() before .emit(), because emitting an event with no listener attached does nothing (with one exception below).
// The error event
// javascriptmyemitter.on('error', (err) => {
//     console.log(err, "Has occoured");
// });

// myemitter.emit('error', new Error("sometingi went wroonf"));
// This part deserves special attention, because 'error' is not just another custom string — Node treats it specially. If you .emit('error', ...) on an EventEmitter and there is no listener registered for 'error', Node will throw that error and crash your program. This is the one event name with built-in behavior baked into the EventEmitter class itself — every other event name you invent is inert until you attach a listener; 'error' is the one that bites you if you forget to.
// That's exactly why your code registers the 'error' listener — you're not just demonstrating syntax, you're avoiding a crash. Try commenting out that .on('error', ...) block and re-running — you'll see Node throw an unhandled error instead of quietly logging it.
// Why this matters for what's coming next
// Real-time apps (chat apps, live notifications, streaming data) are built on exactly this pattern: something happens (a new chat message, a finished file upload, a completed database write) → .emit() fires → any number of .on() listeners react independently. It decouples "the thing that happened" from "everything that should happen in response," without tightly wiring them together in one function.
// One small naming note unrelated to the logic: greethandler and goodbyehandler work fine as-is, but conventionally people camelCase multi-word function names (greetHandler, goodbyeHandler) — purely a readability convention, not something that affects how the code runs.