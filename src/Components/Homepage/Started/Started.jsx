import React from 'react';

const Started = () => {
    const steps = [
    {
      id: "01",
      title: "Create Account",
      description: "Sign up for free in seconds. No credit card required to get started.",
      icon: (
       <img src="https://i.ibb.co.com/pBtCXRDY/user.png" alt="" />
      ),
    },
    {
      id: "02",
      title: "Choose Products",
      description: "Browse our catalog and select the tools that fit your needs.",
      icon: (
       <img src="https://i.ibb.co.com/wZHDxzxH/package.png" alt="" />
      ),
    },
    {
      id: "03",
      title: "Start Creating",
      description: "Download and start using your premium tools immediately.",
      icon: (
        <img src="https://i.ibb.co.com/yvffrzg/rocket.png" alt="" />
      ),
    },
  ];
    return (
        <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Get Started In 3 Steps
          </h2>
          <p className="text-slate-500 text-lg">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="relative bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center">
              
              <div className="absolute top-6 right-6 bg-purple-600 text-white font-bold text-sm px-3 py-1 rounded-full">
                {step.id}
              </div>

              
              <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-8">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {step.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
};

export default Started;