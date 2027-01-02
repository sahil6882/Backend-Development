import express from "express"
import crypto from "crypto"  // import isiliye kiya for unique id
import fs from "node:fs/promises" //isliye kiya data ko file mai store krne k liye

const app = express();
const PORT = 5005; // USE in app listen
app.use(express.json())
app.use(express.text())

app.get("/", (req, res) => {
    res.send("ok")
})

async function getTodosFromFile() {
    let data = [];
    try {
        let raw = await fs.readFile("todos.json", "utf8")
        data = JSON.parse(raw) || [];
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]")
        }
    }
    return data
}

// crete todo api
app.post("/todos", async (req, res) => { // async isliye use kiy kyki niche hmm fs promise use krngey
    const { title, description } = req.body || {}; //|| {} → Agar req.body falsy ho (jaise undefined ya null), toh empty object {} use hoga.


    //validation
    if (!title?.trim()) { //  Check karta hai ki title missing, empty ya sirf spaces toh nahi hain; agar haan, toh condition true hogi.
        return res.status(400).json({
            success: false,
            message: "Title is required",
        });

    }
    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: "description is required",
        });
    }

    let newTodo = {
        id: crypto.randomUUID(),
        title,
        description,
        isCompleted: false,
        createdAt: Date.now(),

    }
    let data = await getTodosFromFile()
    data.push(newTodo);

    await fs.writeFile("todos.json", JSON.stringify(data, null, 2));

    res.status(201).json({
        sucess: true,
        message: " Todo created sucessfully",
        data: newTodo,
    })


})


// get all todos
app.get("/todos", async (req, res) => { // async likhne ki aadat daal lo
    let data = await getTodosFromFile()
    res.status(200).json({
        success: true,
        message: " Todos fetched succesfully",
        data,


    })
})


// Get a single todo
app.get("/todos/:id" ,async (req,res) =>{
    const {id} = req.params;

    const todos = await getTodosFromFile();

    const todo = todos.find((todo) => todo.id ===id); //Number(id) isliye nhikiya kyuki Vo hexadecimal string hai jo crptyo se li hai

    if(!todo){
        return res.status(404).json({
            sucess : false,
            message : "Todo not found",
        })
    }
    res.status(200).json({
        sucess : true,
        message : "toto fetched successfully" ,
        data : todo,
    });

});


// update todo
app.patch("/todos/:id" , async (req , res) => {
    const {id} = req.params
    const {title , description , icCombleted} = req.body || {} ;

    const todos = await getTodosFromFile();
    const updatetodo = todos.find((todo) => todo.id === id);

     if(!updatetodo){
        return res.status(404).json({
            sucess : false,
            message : "Todo not found",
        })
    }
    if(title?.trim()){
        updatetodo.title = title;
    }

    if(description?.trim){
        updatetodo.description = description;
    }

    if( typeof isCompleted === "boolean"){
        updatetodo.isCompleted = isCompleted;
    }

    await fs.writeFile("todos.json" , JSON.stringify(todos ,null ,2))


    res.status(200).json({
        success : true ,
        message : "Todo updated sucessfully",
        data : updatetodo,
    })
})


// Delete todo
app.delete("/todos/:id", async (req, res) => {
  const { id } = req.params;

  let todos = await getTodosFromFile();

//   [1, 3, 5,6] => filter => 5 => after filter => [1,3,6] => save in file

  const deleteTodo = todos.find((todo) => todo.id === id);

  if (!deleteTodo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found.",
    });
  }

  todos = todos.filter((todo) => { // filter() original array ko modify nahi karta. Ye ek new array return karta hai.
    if (todo.id !== id) { //5 ko chhodkar baaki sab students ki new list banao. -->mtlb 5 dleted (5 ki id hmm upar se laaye hai)
      return todo; // Is Todo ko new array mein rakho.
    }
  });

  await fs.writeFile("todos.json", JSON.stringify(todos, null, 2));

  res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
  });
});




app.listen(PORT, () => {
    console.log("server is running on port :", PORT)
})