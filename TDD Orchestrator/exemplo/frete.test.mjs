import test from 'node:test'
import assert from 'node:assert/strict'
import { frete } from './frete.mjs'

test('cobra R$ 15 em compras de R$ 99,99', () => {
  assert.equal(frete(9999), 1500)
})

test('rejeita subtotais inválidos', () => {
  for (const valor of [-1, 1.5, NaN]) {
    assert.throws(() => frete(valor), RangeError)
  }
})
