import express from "express"
import products from "./products.json" with {type : 'json'} ;

const app = express()  // server === app bhi likh sktey most time use

// Middle ware
app.use(express.text())
app.use(express.json())


const students = [
    {   id : 1,
        name : "sahil",
        age : 20 
    },
     {  id : 2,
        name : "aditya",
        age : 20 
    }, {
        id : 3,
        name : "janvii",
        age : 20 
    }
    , {
        id : 4,
        name : "bristi",
        age : 20 
    }
]

app.get("/" , (req , res) => {
    res.status(201)
    res.send("hello ")
})

app.get("/about" , (req , res) =>{
    res.send("about")
})

app.get("/conatct" , (req, res) => {
    res.send("contact")
})


// --- How can u send data to backend through request
// ------- 1 METHOD ----------(PARAMS)
app.get("/students/:id" , (req , res) => {
//console.log(req.url)  // if code in node js 
//console.log(req.params)  // object of parameters
const {id } = req.params;
let student = students.find((std) => std.id === Number(id))
if (student) {
   return res.json(student)   // return early return krna padhta hai
}
    // res.status(404)
    // res.json({message : `student not found with id=${id}`})
    //Method chaning
    res.status(404).json({message : `student not found with id=${id}`})


   
})



//----------2 METHOD (query paramas) --------- // Middle ware //  app.use(express.text())
app.get("/products" , (req ,res) =>{
//console.log(req.url)  // if code in node js 
// console.log(req.query)
    const {name} = req.query;

    let result = [...products]
    if (name ){
        result = result.filter((p) => 
            p.name.toLowerCase().includes(name.toLocaleLowerCase())
        );
        if(result.length){
        return res.json(result)
        }
        res.status(404) .json({meassage :"product not found" })
    }
    res.json(result);
}
)

// --------- 3 Method (Body) -------- 
app.post("/products" , (req , res) => {
    // console.log(req.header["content-type"])
    // console.log(req.body)

    const { name , category , price } = req.body;
     
    let newId = products.length + 1 ;
    let newProduct = {
        id : newId,
        name,
        category,
        price,
        rating : 0,

    };
    products.push(newProduct);

    res.status(201).json({
        data :newProduct,
        meassage : "Product created sucessfully"
    });
});


app.listen(5050 , () => {
    console.log("Server is running on PORT " , 5050)
})