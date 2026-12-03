import { getUser, setUser } from "../helpers/fileData.js"
import { hashpassword, comparepassword } from "../helpers/hashing.js"
import { withoutPassword } from "../helpers/format.js"

class AuthController {
  async register(req, res) {
    try {
      const users = await getUser()
      const {
        confirmPassword,
        id,
        role,
        createdAt,
        updatedAt,
        ...userData
      } = req.body || {}

      const phone = typeof userData.phone === "string" ? userData.phone.trim() : ""
      const email =
        typeof userData.email === "string"
          ? userData.email.trim().toLowerCase()
          : ""
      const password = userData.password

      if (!phone || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "Telefon raqam, email va parol majburiy",
        })
      }

      if (confirmPassword !== undefined && password !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: "Parollar bir xil emas",
        })
      }

      const phoneExists = users.some((u) => u.phone === phone)
      if (phoneExists) {
        return res.status(409).json({
          success: false,
          message: "Bu telefon raqam allaqachon ro'yxatdan o'tgan",
        })
      }

      const emailExists = users.some(
        (u) => typeof u.email === "string" && u.email.toLowerCase() === email
      )
      if (emailExists) {
        return res.status(409).json({
          success: false,
          message: "Bu email allaqachon ro'yxatdan o'tgan",
        })
      }

      const hashed = await hashpassword(password)
      const now = new Date().toISOString()
      const maxId = users.reduce(
        (max, u) => (typeof u.id === "number" && u.id > max ? u.id : max),
        0
      )

      const newUser = {
        ...userData,
        id: maxId + 1,
        phone,
        email,
        password: hashed,
        createdAt: now,
        updatedAt: now,
      }

      users.push(newUser)
      await setUser(users)

      return res.status(201).json({
        success: true,
        message: "Ro'yxatdan o'tdingiz",
        data: withoutPassword(newUser),
      })
    } catch (err) {
      console.error("Register error:", err)
      return res.status(500).json({
        success: false,
        message: "Serverda xatolik",
      })
    }
  }

  async login(req, res) {
    try {
      const { phone, password } = req.body || {}
      const normalizedPhone = typeof phone === "string" ? phone.trim() : ""

      const invalid = () =>
        res.status(401).json({
          success: false,
          message: "Telefon raqam yoki parol noto'g'ri",
        })

      if (!normalizedPhone || !password) {
        return invalid()
      }

      const users = await getUser()
      const user = users.find((u) => u.phone === normalizedPhone)

      if (!user || !user.password) return invalid()

      const isMatch = await comparepassword(password, user.password)
      if (!isMatch) return invalid()

      return res.status(200).json({
        success: true,
        message: "Xush kelibsiz",
        data: withoutPassword(user),
      })
    } catch (err) {
      console.error("Login error:", err)
      return res.status(500).json({
        success: false,
        message: "Serverda xatolik",
      })
    }
  }
}

export default new AuthController()