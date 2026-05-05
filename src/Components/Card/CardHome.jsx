import React, { use, } from 'react';
import Products from './Products';


const CardHome = ({products,carts,setCarts}) => {
    const cardHome = use(products);
  

    console.log(cardHome,);
    return (
        <div className='container mx-auto py-20 items-center'>
            
           

    
    

            <div className='grid md:grid-cols-3 grid-cols-2 mt-10 gap-5'>
                {
                    cardHome.map(cardHome => (
                        <Products key={cardHome.id} cardHome={cardHome} carts={carts} setCarts={setCarts} ></Products>
                    )
                    )
                }
            </div>
            
            
        </div>
    );
};

export default CardHome;


   