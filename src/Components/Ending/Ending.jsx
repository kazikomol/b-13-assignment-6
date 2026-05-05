import React from 'react';

const Ending = () => {
    return (
        <div className="conatiner mx-auto  ">
      <div className="container mx-auto bg-primary p-12 text-center text-white shadow-2xl">
        {/* Heading */}
        <h2 className="text-3xl  font-bold mb-6">
          Ready To Transform Your Workflow?
        </h2>
        
        {/* Subtext */}
        <p className="text-slate-400  mb-10  mx-auto leading-relaxed">
          Join thousands of professionals who are already using Digitools to work smarter.<br></br>
          Start your free trial today.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <button className="bg-white text-purple-400 font-semibold px-8 py-4 rounded-3xl hover:bg-purple-50  shadow-lg">
            Explore Products
          </button>
          <button className="bg-transparent border-2 border-white/50 text-white font-bold px-8 py-4 rounded-3xl hover:bg-white/10">
            View Pricing
          </button>
        </div>

        {/* Footer Info */}
        <p className="text-sm text-slate-400 font-medium opacity-80">
          14-day free trial • No credit card required • Cancel anytime
        </p>
      </div>
    </div>
    );
};

export default Ending;
