import express from "express"

//1 step
const server = express();

//3 step
server.get("/" , (req , res) => {
    // res.end("Hello this is response server ")
    res.send("Hello this is response server ") // end == send (allmost thoda diff hota h bss)
})

// another example of step 3
server.get("/users" , (req , res) => {
    res.json({name : "sahil " , age : 21 });
})

//2 step
server.listen(8000 , () => {
    console.log("server is running on port " , 8000)
})