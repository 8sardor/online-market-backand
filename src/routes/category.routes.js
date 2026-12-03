import { Router } from "express"
import categoryController from "../controller/category.controller.js"
import { validate } from "../middleware/validate.middleware.js"
import { CreateProductSchema,UpdateProductSchema } from "../validation/product.validation.js"
const categoryr=new Router()
categoryr
.get('/',categoryController.getAll)
.get("/:category",categoryController.getID)
.post('/',validate(CreateProductSchema,UpdateProductSchema),categoryController.post)
.put("/:category",validate(CreateProductSchema,UpdateProductSchema),categoryController.put)
.delete("/:category",categoryController.delete);
export{
    categoryr
}