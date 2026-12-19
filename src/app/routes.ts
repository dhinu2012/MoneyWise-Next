export const primaryRoutes = ['home', 'activity', 'plan', 'insights'] as const
export const routeTitles = {
  home:'Home', activity:'History', plan:'Plan', insights:'Review',
  settings:'Settings', 'what-if':'What if I save more?', grow:'Grow', forecast:'Money ahead',
  buy:'Before you buy', wallets:'Wallets', debts:'Borrowing & lending', goals:'My goals',
  regular:'Regular payments & income', limits:'Spending limits', spending:'Spending plan', wishlist:'Things I want', feasibility:'Can I reach my goal?',
  breakdown:'All-time spending', observations:'All observations', progress:'My progress',
} as const
export type Route=keyof typeof routeTitles
export function routeFromHash(hash:string):Route{
  const name=hash.slice(2)
  return hash.startsWith('#/')&&Object.hasOwn(routeTitles,name)?name as Route:'home'
}
export function routeHref(route:Route){return '#/'+route}
export function parent(route:Route){
  if(['progress','breakdown','observations'].includes(route))return 'insights'
  if(!['settings','home','plan','insights','activity'].includes(route))return 'plan'
  return undefined
}
