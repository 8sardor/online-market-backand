import Joi from "joi";

const CreateProductSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    "number.base": "ID raqam bo'lishi shart",
    "number.integer": "ID butun son bo'lishi shart",
    "number.positive": "ID 0 dan katta bo'lishi shart",
    "any.required": "ID kiritish shart",
  }),
  name: Joi.string().min(3).max(200).required().messages({
    "string.min": "Mahsulot nomi minimal 3 ta harfdan kam bo'lmasligi shart",
    "string.max": "Mahsulot nomi maximal 200 ta harfdan ko'p bo'lmasligi shart",
    "string.empty": "Mahsulot nomi bo'sh bo'lmasligi shart",
    "any.required": "Mahsulot nomini kiritish shart",
  }),
  category: Joi.string()
    .valid(
      "Elektronika",
      "Maishiy texnika",
      "Kiyim-kechak va poyabzal",
      "Uy-ro'zg'or buyumlari",
      "Avtotovarlar va qurilish",
      "Go'zallik va parvarish"
    )
    .required()
    .messages({
      "string.empty": "Kategoriya bo'sh bo'lmasligi shart",
      "any.only": "Noto'g'ri kategoriya tanlandi",
      "any.required": "Kategoriya kiritish shart",
    }),
  price_uzs: Joi.number().integer().min(1000).required().messages({
    "number.base": "Narx raqam formatida bo'lishi shart",
    "number.integer": "Narx butun son bo'lishi shart",
    "number.min": "Narx minimal 1000 so'mdan kam bo'lmasligi shart",
    "any.required": "Narx kiritish shart",
  }),
  rating: Joi.number().min(0).max(5).required().messages({
    "number.base": "Reyting raqam bo'lishi shart",
    "number.min": "Reyting 0 dan kam bo'lmasligi shart",
    "number.max": "Reyting 5 dan ko'p bo'lmasligi shart",
    "any.required": "Reyting kiritish shart",
  }),
  in_stock: Joi.boolean().required().messages({
    "boolean.base": "Sotuvda mavjudligi faqat true yoki false bo'lishi shart",
    "any.required": "in_stock maydonini kiritish shart",
  }),
  marketplace: Joi.string().valid("Uzum Market").required().messages({
    "string.empty": "Marketplace bo'sh bo'lmasligi shart",
    "any.only": "Marketplace faqat 'Uzum Market' bo'lishi shart",
    "any.required": "Marketplace kiritish shart",
  }),
  url: Joi.string()
    .uri()
    .pattern(/^https:\/\/uzum\.uz\//)
    .required()
    .messages({
      "string.empty": "URL maydoni bo'sh bo'lmasligi shart",
      "string.uri": "To'g'ri URL formatida yozing",
      "string.pattern.base": "URL https://uzum.uz/ bilan boshlanishi shart",
      "any.required": "URL kiritish shart",
    }),
});

const UpdateProductSchema = Joi.object({
  name: Joi.string().min(3).max(200).messages({
    "string.min": "Mahsulot nomi minimal 3 ta harfdan kam bo'lmasligi shart",
    "string.max": "Mahsulot nomi maximal 200 ta harfdan ko'p bo'lmasligi shart",
    "string.empty": "Mahsulot nomi bo'sh bo'lmasligi shart",
  }),
  category: Joi.string()
    .valid(
      "Elektronika",
      "Maishiy texnika",
      "Kiyim-kechak va poyabzal",
      "Uy-ro'zg'or buyumlari",
      "Avtotovarlar va qurilish",
      "Go'zallik va parvarish"
    )
    .messages({
      "string.empty": "Kategoriya bo'sh bo'lmasligi shart",
      "any.only": "Noto'g'ri kategoriya tanlandi",
    }),
  price_uzs: Joi.number().integer().min(1000).messages({
    "number.base": "Narx raqam formatida bo'lishi shart",
    "number.integer": "Narx butun son bo'lishi shart",
    "number.min": "Narx minimal 1000 so'mdan kam bo'lmasligi shart",
  }),
  rating: Joi.number().min(0).max(5).messages({
    "number.base": "Reyting raqam bo'lishi shart",
    "number.min": "Reyting 0 dan kam bo'lmasligi shart",
    "number.max": "Reyting 5 dan ko'p bo'lmasligi shart",
  }),
  in_stock: Joi.boolean().messages({
    "boolean.base": "Sotuvda mavjudligi faqat true yoki false bo'lishi shart",
  }),
  marketplace: Joi.string().valid("Uzum Market").messages({
    "any.only": "Marketplace faqat 'Uzum Market' bo'lishi shart",
  }),
  url: Joi.string()
    .uri()
    .pattern(/^https:\/\/uzum\.uz\//)
    .messages({
      "string.uri": "To'g'ri URL formatida yozing",
      "string.pattern.base": "URL https://uzum.uz/ bilan boshlanishi shart",
    }),
});

const ProductsListSchema = Joi.array()
  .items(CreateProductSchema)
  .min(1)
  .unique("id")
  .required()
  .messages({
    "array.base": "Mahsulotlar ro'yxati massiv (array) bo'lishi shart",
    "array.min": "Ro'yxatda kamida 1 ta mahsulot bo'lishi shart",
    "array.unique": "Mahsulot ID lari takrorlanmasligi shart",
  });

export { CreateProductSchema, UpdateProductSchema, ProductsListSchema };