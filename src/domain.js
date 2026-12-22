export const lineTotal = item => Math.round((Number(item?.price) || 0) * (Number(item?.qty) || 0));
export const orderSubtotal = items => (items || []).reduce((sum, item) => sum + lineTotal(item), 0);
export const finalTotal = (items, leftovers = [], percent = 0) => {
  const base = Math.max(0, orderSubtotal(items) - orderSubtotal(leftovers));
  return Math.round(base * (1 + Math.max(0, Number(percent) || 0) / 100));
};
export const paymentSummary = (payments = [], total = 0) => {
  const paid = (payments || []).reduce((sum, p) => sum + Math.max(0, Number(p.amount) || 0), 0);
  return { paid, remaining: Math.max(0, Number(total) - paid), overpaid: Math.max(0, paid - Number(total)) };
};
export const canClose = (payments = [], total = 0) => {
  const s = paymentSummary(payments, total);
  return total >= 0 && s.remaining === 0 && s.overpaid === 0;
};
export const makeSale = (place, leftovers = [], percent = 0, payments = []) => {
  const items = (place?.items || []).map(i => ({...i}));
  const left = (leftovers || []).map(i => ({...i}));
  return {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    time: new Date().toISOString(),
    place: place?.name || '',
    items,
    leftovers: left,
    leftoverAmount: orderSubtotal(left),
    extraPercent: Math.max(0, Number(percent) || 0),
    total: finalTotal(items, left, percent),
    payments: (payments || []).map(p => ({...p}))
  };
};
export const clonePresetItems = preset => (preset?.items || []).map(i => ({
  ...i,
  id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
  qty: Number(i.qty) || 0
}));
