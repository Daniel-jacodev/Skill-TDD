export function frete(subtotal) {
  if (!Number.isSafeInteger(subtotal) || subtotal < 0) {
    throw new RangeError('Subtotal inválido')
  }
  return 1500
}
