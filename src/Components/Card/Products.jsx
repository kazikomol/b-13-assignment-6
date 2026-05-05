import { Check } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Products = ({cardHome,carts,setCarts}) => {
    const [isBuy,setIsBuy] = useState(false);
const handlebuy=()=>{
    setIsBuy(true);
    setCarts([...carts, cardHome]);
    toast(`${cardHome.name} is added to card`)

}

    return (
        <div className='flex justify-center' >
      <div className="w-[320px] bg-white rounded-2xl shadow-md p-6 relative ">
        
       
       

        
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 mb-4">
          <img className='h-5 w-5' src={cardHome.icon} alt="/icon" />
        </div>
          {cardHome.tag && (
  <div className="absolute top-4 right-4 bg-orange-100 text-orange-500 text-xs px-3 py-1 rounded-full font-medium ">

    {cardHome.tag}
  </div>
)}

        
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {cardHome.name}
        </h2>

       
        <p className="text-gray-500 text-sm mb-4">
          {cardHome.description}
        </p>

        
        <div className="mb-4">
          <span className="text-2xl font-bold text-gray-900">{cardHome.price}</span>
          <span className="text-gray-500 text-sm">{cardHome.period}</span>
        </div>

        
       <ul className="space-y-4 mb-10">
                {cardHome.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

        
       <button onClick={handlebuy} className="w-full py-3 rounded-full text-white font-medium bg-primary hover:opacity-90 transition">
                                    {isBuy ? "Added to the cart" : "Buy Now" }
                                </button>
      </div>
    </div>
    );
};

export default Products;