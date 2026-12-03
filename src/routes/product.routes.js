import { Router } from "express"
import  productcontroller  from "../controller/product.controller.js"
import { validate } from "../middleware/validate.middleware.js"
import { CreateProductSchema,UpdateProductSchema } from "../validation/product.validation.js"
const productr=new Router()
productr
.get('/',productcontroller.getAll)
.get("/:id",productcontroller.getID)
.post('/',validate(CreateProductSchema,UpdateProductSchema),productcontroller.post)
.put("/:id",validate(CreateProductSchema,UpdateProductSchema),productcontroller.put)
.delete("/:id",productcontroller.delete);
export{
    productr
}