import React from 'react';
export default function Cart({cart,onCheckout,onBack}){
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  return (
    <div>
      <h2>Carrinho</h2>
      {cart.length===0? <p>Vazio</p> : (
        <div>
          {cart.map(i=> (
            <div key={i.id} style={{display:'flex',justifyContent:'space-between'}}>
              <div>{i.name} x{i.qty}</div>
              <div>R$ {(i.price*i.qty).toFixed(2)}</div>
            </div>
          ))}
          <h3>Total: R$ {total.toFixed(2)}</h3>
          <button onClick={onCheckout}>Ir ao Checkout</button>
        </div>
      )}
      <div style={{marginTop:12}}><button onClick={onBack}>Voltar</button></div>
    </div>
  )
}
