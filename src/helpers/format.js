const withFinalPrice = (product) => ({
  ...product,
  finalPrice: Math.round(product.price * (100 - product.discountPercent) / 100),
})
const withoutPassword = ({ password, ...rest }) => rest
export{
    withoutPassword,
    withFinalPrice 

}