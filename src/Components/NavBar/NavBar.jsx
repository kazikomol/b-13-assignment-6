import { ShoppingCart } from 'lucide-react';
import React from 'react';


const NavBar = () => {
    return (
        
            <div className="navbar bg-base-100 shadow-sm px-4 container mx-auto sm:flex ">
               
                <div className="navbar-start">
                    <a className="btn btn-ghost text-2xl text-blue-600 font-bold">DigiTools</a>
                </div>

               
                <div className="navbar-center lg:flex">
                    <ul className='flex items-center justify-center gap-4'>
                        <li><a href="/products">Products</a></li>
                        <li><a href="/products">Features</a></li>
                        <li><a href="/pricing">Pricing</a></li>
                        <li><a href="/testimonials">Testimonials</a></li>
                        <li><a href="/faq">FAQ</a></li>
                    </ul>
                </div>

                
                <div className="navbar-end gap-2">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <ShoppingCart />
                                
                            </div>
                        </div>
                      
                    </div>
                    
                    <a className='btn btn-ghost' href="/login">Login</a>
                    <button className='btn btn-primary rounded-2xl'>
                        Get Started
                    </button>
                </div>
            </div>
        
    );
};

export default NavBar;