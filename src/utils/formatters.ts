export const formatPrice = (price: number): string => {
  if (price >= 1000000) {
    return `${(price / 1000000).toFixed(1)} млн ₽`
  } else if (price >= 1000) {
    return `${(price / 1000).toFixed(0)} тыс. ₽`
  }
  return `${price} ₽`
}

export const formatMileage = (mileage?: number): string => {
  if (!mileage) return "0 км"
  return `${mileage.toLocaleString()} км`
}

export const formatPhone = (phone: string): string => {
  return phone.replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, '+$1 ($2) $3-$4-$5')
}