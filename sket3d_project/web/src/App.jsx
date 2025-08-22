import React, { useState } from 'react';
import Catalog from './components/Catalog';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
export default function App(){
  const [view,setView] = useState('catalog');
  const [cart,setCart] = useState([]);
  function handleAdd(item){
    const exists = cart.find(i=>i.id===item.id);
    if(exists){ setCart(cart.map(i=> i.id===item.id? {...i, qty: i.qty+1}: i)); }
    else setCart([...cart,{...item, qty:1}]);
  }
  return (
    <div style={{padding:20}}>
      {view==='catalog' && <Catalog onAdd={handleAdd} onGoCart={()=>setView('cart')}/>} 
      {view==='cart' && <Cart cart={cart} onCheckout={()=>setView('checkout')} onBack={()=>setView('catalog')}/>} 
      {view==='checkout' && <Checkout cart={cart} onSuccess={()=>setView('catalog')} onBack={()=>setView('cart')}/>} 
    </div>
  )
}
