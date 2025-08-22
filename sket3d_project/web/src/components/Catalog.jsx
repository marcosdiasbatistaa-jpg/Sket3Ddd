import React from 'react';
const models = [
  {id:1,name:'Casa Moderna',price:49.9},
  {id:2,name:'Sofa 3 Lugares',price:19.9},
  {id:3,name:'Carro SUV',price:29.9}
];
export default function Catalog({onAdd,onGoCart}){
  return (
    <div>
      <h1>Sket3D - Catálogo</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:12}}>
        {models.map(m=> (
          <div key={m.id} style={{border:'1px solid #ddd',padding:12,borderRadius:8}}>
            <h3>{m.name}</h3>
            <p>R$ {m.price.toFixed(2)}</p>
            <button onClick={()=>onAdd(m)}>Adicionar</button>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}><button onClick={onGoCart}>Ver Carrinho</button></div>
    </div>
  )
}
