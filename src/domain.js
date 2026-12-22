export const money = n => Math.round((Number(n)||0)+Number.EPSILON);
export const lineTotal = i => money(Number(i.qty||0)*Number(i.price||0));
export const orderSubtotal = items => (items||[]).reduce((s,i)=>s+lineTotal(i),0);
export const leftoverTotal = items => (items||[]).reduce((s,i)=>s+lineTotal(i),0);
export const finalTotal = (items,leftovers,pct) => money(Math.max(0,orderSubtotal(items)-leftoverTotal(leftovers))*(1+(Number(pct)||0)/100));
export const paymentSummary = (payments,total) => { const paid=(payments||[]).reduce((s,p)=>s+money(p.amount),0); return {paid,remaining:Math.max(0,money(total)-paid),overpaid:Math.max(0,paid-money(total))}; };
export const canClose = (payments,total) => { const p=paymentSummary(payments,total); return p.remaining===0&&p.overpaid===0; };
export const clonePresetItems = preset => (preset?.items||[]).map(i=>({...i,id:crypto.randomUUID?.()||Math.random().toString(36).slice(2)}));
export function makeSale(place, leftovers, pct, payments, now=new Date()) { const total=finalTotal(place.items,leftovers,pct); if(!canClose(payments,total)) throw new Error('To‘lov to‘liq emas'); return {id:crypto.randomUUID?.()||Math.random().toString(36).slice(2),placeId:place.id,place:place.name,items:structuredClone(place.items),leftovers:structuredClone(leftovers),extraPercent:Number(pct)||0,subtotal:orderSubtotal(place.items),leftoverAmount:leftoverTotal(leftovers),total,payments:structuredClone(payments),time:now.toISOString()}; }
