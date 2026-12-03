import { getProduct, setProduct } from "../helpers/fileData.js"
import {CreateProductSchema,UpdateProductSchema} from "../validation/product.validation.js"
import {withFinalPrice} from '../helpers/format.js'
class productcontroller {
  async getAll(req, res) {
    try {
      const products = await getProduct()
      return res.status(200).json({
        success: true,
        data: withFinalPrice(products),
      })
    } catch (err) {
      return res.status(404).json({
        success: false,
        message: `Malumot topilmadi ${err.message}`,
      })
    }
  }

  async getID(req, res) {
    try {
      const id = +req.params.id
      const result = await getProduct()
      const product = result.find((el) => el.id === id)

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Mahsulot topilmadi ${id}`,
        })
      }

      return res.status(200).json({
        success: true,
        message: "Mahsulot topildi",
        data: withFinalPrice(product),
      })
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      })
    }
  }

  /// POST
  async post(req, res) {
    try {
      const { error, value } = CreateProductSchema.validate(req.body, {
        abortEarly: false,
      })

      if (error) {
        return res.status(400).json({
          success: false,
          message: "Validatsiya xatoligi",
          errors: error.details.map((e) => e.message),
        })
      }

      const products = await getProduct()
      const exists = products.some((el) => el.id === value.id)

      if (exists) {
        return res.status(409).json({
          success: false,
          message: `Bu ID (${value.id}) bilan mahsulot allaqachon mavjud`,
        })
      }

      products.push(value)
      await setProduct(products)

      return res.status(201).json({
        success: true,
        message: "Yangi mahsulot qo'shildi",
        data: withFinalPrice(value),
      })
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: `Server error: ${err.message}`,
      })
    }
  }

  /// PUT
  async put(req, res) {
    try {
      const id = +req.params.id

      

      const { error, value } = UpdateProductSchema.validate(req.body, {
        abortEarly: false,
      })

      if (error) {
        return res.status(400).json({
          success: false,
          message: "Validatsiya xatoligi",
          errors: error.details.map((e) => e.message),
        })
      }

      const products = await getProduct()
      const index = products.findIndex((el) => el.id === id)

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: `Mahsulot topilmadi ${id}`,
        })
      }

      const updatedProduct = {
        ...products[index],
        ...value,
        id,
      }

      products[index] = updatedProduct
      await setProduct(products)

      return res.status(200).json({
        success: true,
        message: "Mahsulot muvaffaqiyatli yangilandi",
        data: withFinalPrice(updatedProduct),
      })
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: `Server error: ${err.message}`,
      })
    }
  }

  /// DELETE
  async delete(req, res) {
    try {
      const id = +req.params.id


      const products = await getProduct()
      const index = products.findIndex((el) => el.id === id)

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: `Mahsulot topilmadi ${id}`,
        })
      }

      const [deletedProduct] = products.splice(index, 1)
      await setProduct(products)

      return res.status(200).json({
        success: true,
        message: "Mahsulot muvaffaqiyatli o'chirildi",
        data:withFinalPrice(deletedProduct),
      })
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: `Server error: ${err.message}`,
      })
    }
  }
}

export default new productcontroller 