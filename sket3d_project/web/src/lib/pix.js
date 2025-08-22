export function buildPixPayload(base, amount){
  const amountField = `540${String(Math.round(amount*100))}`;
  return base + amountField + '0510pXTOpznZwU6304A45F';
}
export function qrForPayload(payload){
  return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(payload)}`;
}
