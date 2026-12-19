import {it,expect} from 'vitest'
import {keyValue} from '../app/MoneyKeys'
it('builds decimal currency and allows corrections without exceeding the limit',()=>{
  expect(['.','5','.','2','7'].reduce(keyValue,'')).toBe('0.52')
  expect(keyValue('30.55','erase')).toBe('30.5')
  expect(keyValue('1000000.0','1')).toBe('1000000.0')
  expect(keyValue('0','3')).toBe('3')
  expect(keyValue('','erase')).toBe('')
})
