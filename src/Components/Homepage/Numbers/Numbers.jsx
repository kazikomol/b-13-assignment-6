import { Key } from 'lucide-react';
import React from 'react';

const Numbers = () => {
    const statsData = [
  {
    "label": "Active Users",
    "value": "50K+"
  },
  {
    "label": "Premium Tools",
    "value": "200+"
  },
  {
    "label": "Rating",
    "value": "4.9"
  }
]
    return (
        <div className='bg-blue-700 py-12 px-6'>
            <div className='container mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0'>
                {
                    statsData.map(stat=>(
                        <div
                            className="flex flex-col items-center justify-center text-white px-12 lg:px-24">
                            <h2 className="text-5xl font-bold mb-2">{stat.value}</h2>
                            <p className="text-lg opacity-90">{stat.label}</p>
                            <div className="divider divider-horizontal divider-start"></div>
                        </div>

                        
                        
                        
                    ))
                }
            </div>
            
        </div>
    );
};

export default Numbers;