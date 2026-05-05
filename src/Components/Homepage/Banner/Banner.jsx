import React from 'react';
import banner from "../../../assets/banner.png";
import { CiPlay1 } from 'react-icons/ci';

const Banner = () => {
    return (
        <section className="bg-white min-h-[80vh] flex items-center py-2 px-10">
            <div className="container mx-auto px-6 py-12 lg:flex lg:items-center lg:gap-12">
                
                {/* Left Content Column */}
                <div className="lg:w-1/2">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-400 text-sm font-medium mb-6">
                       <div className="inline-grid *:[grid-area:1/1]">
  <div className="status status-error animate-ping bg-purple-300"></div>
  <div className="status status-error bg-purple-600"></div>
</div> 
                        
                        New: AI-Powered Tools Available
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-800 leading-tight mb-6">
                        Supercharge Your <br />
                        Digital Workflow
                    </h1>

                    {/* Subtext */}
                    <p className="text-lg text-slate-500 mb-4 ">
                        Access premium AI tools, design assets, templates, and productivity
                    </p>
                    
                    <p className="text-slate-400 font-semibold mb-8">Explore Products</p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <button className="btn bg-[#7C3AED] hover:bg-[#6D28D9] border-none text-white rounded-full px-8">
                            Explore Products
                        </button>
                        
                        <button className="btn btn-outline border-purple-300 text-purple-600 rounded-full px-8 gap-2 hover:bg-purple-500 hover:text-white">
                            <CiPlay1></CiPlay1>
                            
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* Right Image Column */}
                <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
                    <div className=" w-full max-w-md">
                        {/* The image should be placed in your public folder */}
                        <img 
                            src={banner} 
                            alt="Digital Workflow Illustration" 
                            
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Banner;