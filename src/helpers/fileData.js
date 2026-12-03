import {join} from 'path'
import { readFile,writeFile } from 'fs/promises'
const fileName=join(process.cwd(),'src/data/users.json')
const productname=join(process.cwd(),'src/data/products.json')
const categoryname=join(process.cwd(),'src/data/caterogry.json')
async function getUser(){
    try{
 const users=await readFile(fileName,'utf-8')
 return JSON.parse(users)
}
    catch(err){
  console.log(`Error is on getUsers ${err.message}`)

    }
}
async function getProduct() {
 try{
    const products=await readFile(productname,'utf-8')
    return JSON.parse(products) 
}
catch(err){
    console.log(`Error is on getProduct ${err.message}`)
}    
}
async function getcatergory() {
   try {
      const catregories=await readFile(categoryname,'utf8')
      return JSON.parse(catregories)
   } catch (err) {
      console.log(`Error is on get  caterogry ${err.message}`)
      
   }
   
}
async function setcatergory(data) {
   try{
      await writeFile(categoryname,JSON.stringify(data,null,2))
   }
   catch(err){
      console.log(`ERROR is on set caterogoriy ${err.message}`)
   }
   
}
async function setUser(data) {
 try {
    await writeFile(fileName,JSON.stringify(data,null,2))
 } catch (err) {
    console.log(`Error is setUser() ${err.message}`)
 }
    
}

async function setProduct(data) {
 try {
    await writeFile(productname,JSON.stringify(data,null,2))
 } catch (err) {
    console.log(`Error is on set product ${err.message}`)
    
 }    
}
export{
    setProduct,
    setcatergory,
    getcatergory,
    setUser,
    getProduct,
    getUser
}