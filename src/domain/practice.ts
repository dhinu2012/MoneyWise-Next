import { sandboxSchema } from './model'
import { add,subtract } from './money'
import type {z} from 'zod'
export type Practice=z.infer<typeof sandboxSchema>
export const initialPractice:Practice={weight:50,path:'mixed',years:1}
export const paths={rise:[20,5],flat:[0,0],fall:[-20,-10],mixed:[-20,10]} as const
export function portfolio(input:Practice){
  const {weight,years,path}=sandboxSchema.parse(input)
  const capital=1000000
  const [a,b]=paths[path]
  // ₹10,000 fictional starting value. Round each holding once, after compounding.
  const value=(portion:number,rate:number)=>Math.round(capital*portion/100*(1+rate/100)**years)
  const left=value(weight,a),right=value(100-weight,b)
  const total=add(left,right)
  return {capital,left,right,total,change:subtract(total,capital),a,b,other:100-weight}
}
