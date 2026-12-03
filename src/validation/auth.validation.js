import Joi from "joi"

const phoneRegex = /^\+?[0-9]{9,15}$/
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/

const CreatuserSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required().messages({
    "string.base": "Ism matn ko'rinishida bo'lishi kerak",
    "string.min": "Minimal 3 ta harfdan kam bo'lmasligi shart",
    "string.max": "Maximal 50 ta harfdan ko'p bo'lmasligi shart",
    "string.empty": "Ism maydoni bo'sh bo'lmasligi shart",
    "any.required": "Ism kiritish shart",
  }),
  phone: Joi.string().trim().pattern(phoneRegex).required().messages({
    "string.base": "Telefon raqam matn ko'rinishida bo'lishi kerak",
    "string.empty": "Telefon raqam bo'sh bo'lmasligi shart",
    "string.pattern.base": "Telefon raqam formati noto'g'ri (masalan: +998901234567)",
    "any.required": "Telefon raqam kiritish shart",
  }),
  email: Joi.string().trim().email().required().messages({
    "string.base": "Email matn ko'rinishida bo'lishi kerak",
    "string.empty": "Email maydoni bo'sh bo'lmasligi kerak",
    "string.email": "To'g'ri email formatida yozing",
    "any.required": "Email yozishingiz shart",
  }),
  password: Joi.string()
    .min(8)
    .max(30)
    .pattern(passwordRegex)
    .required()
    .messages({
      "string.base": "Parol matn ko'rinishida bo'lishi kerak",
      "string.min": "Minimal 8 ta belgidan kam bo'lmasligi shart",
      "string.max": "Maximal 30 ta belgidan ko'p bo'lmasligi shart",
      "string.empty": "Parol maydoni bo'sh bo'lmasligi shart",
      "any.required": "Parol kiritish shart",
      "string.pattern.base":
        "Parolda kamida bitta katta harf, bitta kichik harf, bitta raqam va bitta maxsus belgi (@$!%*?&) bo'lishi kerak",
    }),
  confirmPassword: Joi.string()
    .valid(Joi.ref("password"))
    .optional()
    .messages({
      "any.only": "Parollar bir xil emas",
    }),
})

const LoginSchema = Joi.object({
  phone: Joi.string().trim().pattern(phoneRegex).required().messages({
    "string.base": "Telefon raqam matn ko'rinishida bo'lishi kerak",
    "string.empty": "Telefon raqam bo'sh bo'lmasligi kerak",
    "string.pattern.base": "Telefon raqam formati noto'g'ri",
    "any.required": "Telefon raqam kiritish shart",
  }),
  password: Joi.string().required().messages({
    "string.base": "Parol matn ko'rinishida bo'lishi kerak",
    "string.empty": "Parol bo'sh bo'lmasligi kerak",
    "any.required": "Parol kiritish shart",
  }),
})

export { CreatuserSchema, LoginSchema }