import React from 'react';
import { toast } from 'react-toastify';


const Cart = ({carts,setCarts}) => {
    console.log(carts);

    const handlePayment = () =>{
        setCarts([]);
        toast(` Payment successfull`)

    }
    const handleRemove = (item) => {
  const filteredArray = carts.filter(c => c.id !== item.id)
  setCarts(filteredArray);
  toast(`${item.name} removed from cart`)
}
    return (
        <div className='p-10'>
            <h2 className='text-2xl font-bold'>Your Carts</h2>
            {
                carts.map((item )=> 
                    <div key={item.id}>
                        <div className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 mb-4">
      
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center overflow-hidden border border-gray-100">
          <img 
            src={item.icon} 
            alt={item.name} 
            className="w-5 h-5 object-contain" 
          />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800">{item.name}</h3>
          <p className="text-gray-500 font-medium">${item.price}</p>
        </div>
      </div>

      
      <button 
        onClick={() => handleRemove(item)}
        className="text-pink-500 font-semibold hover:text-pink-600 transition-colors px-4 py-2"
      >
        Remove
      </button>
    </div>

    
    
                        
                    </div>
                    
                 )
            }

            <div className=" flex justify-between  p-5 mt-5 rounded-lg text-xl font-bold">
    <div className='text-slate-400'>Total</div>
    <div>${carts.reduce((sum, item) => sum + item.price, 0)}</div>
</div>

<button onClick={handlePayment} className="btn btn-primary w-full mt-5  text-white text-xl rounded-3xl">
  Proceed to Checkout
</button>

            
        </div>
    );
};

export default Cart;