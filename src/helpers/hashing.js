import bcrypt from 'bcrypt'
const SALT=10
async function hashpassword(password) {
    return await bcrypt.hash(password,SALT)

    
}
async function comparepassword(password,hashpassword){
     return await bcrypt.compare(password,hashpassword)
}
export{
    hashpassword,
    comparepassword
}