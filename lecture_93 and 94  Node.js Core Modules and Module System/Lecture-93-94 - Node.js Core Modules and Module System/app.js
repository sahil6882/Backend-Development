

const fs = require("node:fs") // commonJS tarika to load module in file 
const fsP = require("node:fs/promises")  // ye additinoal chij srif promise waale k liye krni padhti
const path = require("node:path")
const os = require("node:os")

// 3 tarike se kr sktey hay 
// 1 synchoronusly
// console.log("1")
// fs.writeFileSync("hello.txt","this is synchornus based method");
// console.log("data write ho haya ");
// console.log(2)


// 2 callback  (imp)
// console.log("1")
// fs.writeFile("hello.txt","this is call-back based asynchronus method", (err)=>{
//     if(err){
//         console.log("error aa gaya")
//     }
//     console.log("data write ho gaya ")

// },
// );
// console.log(2)


// Promise based asynchronus  (hmm ye use krngey)
// console.log("1")
// async function writeFile(data) {
//     try{
//         const data = await fsP.writeFile("hello.txt","this is promise based asynchornus");
//          console.log("data write ho gaya ")

//     } catch(error){

//     }
    
// }
// writeFile()

// console.log(2)


// how to cange data 
async function writeFile(data = "this is promise based asynchornus") {
    try{
         await fsP.writeFile("hello.txt",data); // consta data isme data 2 baar aa gaya conflict kr raha islye hata diya
         console.log("data write ho gaya ")

    } catch(error){
        console.log(error.message)
    }
    
}
// writeFile(`hii ky haal chaal dosto`)



// Read file
async function readFile(params) {
    try{
        const data = await fsP.readFile("hello.txt","utf-8");
        console.log(data)
    }catch(error){
        console.log(error.message)
    }
}
// readFile()


// Json type k liye 
let student = {
    name : "sahil",
    age : 19,
    gender : "male"
}
// write json
async function writeJson() {
    try{
    await fsP.writeFile("students.json", JSON.stringify(student,null, 2)) // 2 mtlb space dena 
    }catch(error){
        console.log(error.message)
    }
}
//  writeJson()

async function readJson() {
    try{
    const data = await fsP.readFile("students.json",  "utf8") // 2 mtlb space dena 
    console.log(JSON.parse(data)) // JSON.parse -> string to object
    }catch(error){
        console.log(error.message)
    }
}
// readJson()

//append
async function append() {
    try{
    // await fsP.appendFile("students.json", JSON.stringify(student,null, 2)) // 2 mtlb space dena 
    await fsP.appendFile("hello.txt", "Hello jii\n") 
    }catch(error){
        console.log(error.message)
    }
}
//  append()


// for delete
async function deleteFile(path) {
    try{
        await fsP.unlink(path)
    }catch(error){
        // console.log(error.message)
    }
}

// deleteFile("students.json")



//creating folder  or folder k andar folder 
async function createFolder(params) {
    try{
        await fsP.mkdir("media/photo/2026" ,{ // media k andar poto then 2026 folder bnn jayega
            recursive : true // allow to floder for nesting
        })
    }catch(error){
       console.log(error.message) 
    }
}
// createFolder()

// folder k andar file 
async function createFolder(params) {
    try{
        await fsP.writeFile("media/photo/2026/img.png" , "photo")
    }catch(error){
       console.log(error.message) 
    }
}
// createFolder()


// how to read folder
async function readFolder() {
    try{
        const data = await fsP.readdir(__dirname); // "." ye bhi kr sktey
        console.log(data)
    }catch(error){
        console.log(error.message)
    }
}
// readFolder()



// path k liye use hote hai
// console.log(__dirname);
// console.log(__filename);


async function readUsers(params) {
    try{
        const data = await fsP.readFile(path.join("data" , "users.json") , "utf8")
        console.log(data);
    } catch(error){
        console.log(error.message)
    }
    
}
// readUsers()



// path module
// console.log(path.join("data" , "users.json"))
// console.log(path.resolve("data" , "users.json"))

// console.log(path.basename("media/photo/2026"));

// console.log(path.extname("media/photo/2026/img.png"))
// console.log(path.isAbsolute(__dirname))
// console.log(path.parse("media/photo/2026"))




// operating system
console.log(os.arch())
console.log(os.availableParallelism())
console.log(os.cpus().length)
console.log(os.machine())
console.log(os.uptime())
console.log(os.platform())
console.log(os.totalmem())
console.log(os.freemem())
console.log(os.release())