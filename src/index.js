import express from 'express'
import { authr } from './routes/auth.routes.js'
import { categoryr } from './routes/category.routes.js'
import { productr } from './routes/product.routes.js'
import { config } from 'dotenv'
config()
const port=process.env.PORT || 3001
const app =express()
app.use(express.json())
app.use('/auth',authr)
app.use('/products',productr)
app.use('/categories',categoryr)
app.listen(port, () => {
  console.log(`Server is running on ${port} port`);
})