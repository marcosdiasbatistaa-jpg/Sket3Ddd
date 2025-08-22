import React, { useEffect, useState } from 'react';
import { buildPixPayload, qrForPayload } from '../lib/pix';
export default function Checkout({cart,onSuccess,onBack}){
  const amount = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const base = '00020126330014BR.GOV.BCB.PIX0111063399361135204000053039865802BR5925Ryhan Marcos Dias Batista6009SAO PAULO6214';
  const payload = buildPixPayload(base, amount);
  const qr = qrForPayload(payload);
  const [sessionId, setSessionId] = useState(null);
  const [status, setStatus] = useState('pending');
  async function createSession(){
    const r = await fetch('/api/payments/create',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({amount,items:cart})});
    const j = await r.json(); setSessionId(j.sessionId);
  }
  useEffect(()=>{ createSession(); }, []);
  useEffect(()=>{ if(!sessionId) return; const t=setInterval(async ()=>{ const r=await fetch(`/api/payments/status/${sessionId}`); const j=await r.json(); setStatus(j.status); if(j.status==='paid'){ clearInterval(t); onSuccess();}},3000); return ()=>clearInterval(t); },[sessionId]);
  function copyPix(){ navigator.clipboard?.writeText(payload).then(()=>alert('copiado'), ()=>window.prompt('Copie o código PIX:', payload)); }
  return (
    <div>
      <h2>Checkout — R$ {amount.toFixed(2)}</h2>
      <img src={qr} alt="qr" style={{width:200,height:200}}/>
      <div><textarea readOnly value={payload} style={{width:'100%',height:80}}/></div>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        <button onClick={copyPix}>Copiar PIX</button>
        <button onClick={onBack}>Voltar</button>
      </div>
      <p>Status: {status}</p>
    </div>
  )
}
