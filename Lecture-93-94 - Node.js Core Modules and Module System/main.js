
import {createRequire} from "node:module"
const require = createRequire(import.meta.url)


//----------------- cjs module-------------
const Product = require("./product.cjs")
Product.createProduct()
Product.updateProduct()

//----------------- Es module---------------
// jo sahil h vo defalt wala import hai or jo curly braces mai hai vo named imports hai
import sahil , {chatDelete , readMsg} from "./chat.js" // .js is a extension it s mandotary in es module
sahil()

//for dirname and filame in Es Module
console.log(import.meta.dirname)
console.log(import.meta.filename)