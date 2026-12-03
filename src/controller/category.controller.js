import { getcatergory,setcatergory } from "../helpers/fileData.js"
import {CreateProductSchema,UpdateProductSchema} from "../validation/product.validation.js"

class categorycontroller {
  async getAll(req, res) {
    try {
      const products = await getcatergory()
      return res.status(200).json({
        success: true,
        data: products,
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
      const  category= req.params.category
      const result = await getcatergory()
      const product = result.find((el) => el.category === category)

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Bunday kateragoriya  topilmadi ${category}`,
        })
      }

      return res.status(200).json({
        success: true,
        message: "Mahsulot topildi",
        data: product,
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

      const products = await getcatergory()
      const aniqlash = products.some((el) => el.category === value.category)

      if (aniqlash) {
        return res.status(409).json({
          success: false,
          message: `Bu category (${value.category}) bilan mahsulot allaqachon mavjud`,
        })
      }

      products.push(value)
      await setcatergory(products)

      return res.status(201).json({
        success: true,
        message: "Yangi mahsulot qo'shildi",
        data: value,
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
      const category = req.params.category

    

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

      const products = await getcatergory()
      const index = products.findIndex((el) => el.category === category)

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: `Mahsulot topilmadi ${category}`,
        })
      }

      const updatedProduct = {
        ...products[index],
        ...value,
        id,
      }

      products[index] = updatedProduct
      await setcatergory(products)

      return res.status(200).json({
        success: true,
        message: "Mahsulot muvaffaqiyatli yangilandi",
        data: updatedProduct,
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
      const category =req.params.category

      const products = await getcatergory()
      const index = products.findIndex((el) => el.category === category)

      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: `category topilmadi ${category}`,
        })
      }

      const [deletedProduct] = products.splice(index, 1)
      await setcatergory(products)

      return res.status(200).json({
        success: true,
        message: "Mahsulot muvaffaqiyatli o'chirildi",
        data: deletedProduct,
      })
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: `Server error: ${err.message}`,
      })
    }
  }
}

export default new categorycontroller()