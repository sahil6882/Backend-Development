import http from "node:http"; // import krna badega server banane k liye

const shoes = [
  { title: "bata", price: 342 },
  { title: "rupani", price: 4534 },
  { title: "flite", price: 345 },
  { title: "relaxo", price: 5445 },
];

const phones = [
  { title: "iphone 500 pro max", price: 73649 },
  { title: "samsung 64 ulta galaxy black hole", price: 23535 },
  { title: "Iqoo 7000", price: 54523 },
  { title: "Poco 100x infinity", price: 52532 },
];

const server = http.createServer((req, res) =>{// http.createServerse se server banaya //Return a new instance of server
// request
// console.log("HTTP Method " ,req.method )
// console.log("headers " ,req.headers )
// console.log("URL " , req.url)
// console.log("Res")

// small project for shooes and mobile  // Generall known as api
let { url , method} = req;

if(url === "/"){
    res.end("<h1>Welcom to ecommerse website<h1>")
}
else if(url === "/shoes" && method ==="GET"){
res.setHeader("content-type" , "application/json")
res.end(JSON.stringify(shoes))
}
else if(url === "/shoes" && method ==="POST"){
// how to recive body in node.js
req.on("data" , (chunks) => {
shoes.push(JSON.parse(chunks.toString())) // toString isliye kiya kyu data buffer mai aa raha tha
})
res.end("shoes added");
}
else if(url === "/phones"){
res.setHeader("content-type" , "application/json")
res.end(JSON.stringify(phones))
}
else{
    res.end("not found")
}

// Response 
// res.statusCode = "201"
// res.end("hello this is response ")
// res.end("<h1> This Html</h1> <mark> this is mark tag<mark>")
// res.setHeader("content-type" , "text/plain")
// res.setHeader("content-type" , "application/json")

// res.end(JSON.stringify({name : "sahil " , age : 21}))
console.log("Request has arrived")

}) 



server.listen(3000 , () =>{ // request ko listen kr raha h -> port number bhi dena padhta hai
    console.log("server started on port " , 3000)
}) 

