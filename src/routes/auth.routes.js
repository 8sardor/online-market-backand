import { Router } from "express"
import  AuthController  from "../controller/auth.controller.js"
import { validate } from "../middleware/validate.middleware.js"
import { CreatuserSchema,LoginSchema } from "../validation/auth.validation.js"
const authr=new Router()
authr
 .post('/login',validate(LoginSchema), AuthController.login)
 .post('/register',validate(CreatuserSchema),AuthController.register)
 export{
    authr
 }