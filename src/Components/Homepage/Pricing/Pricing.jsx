import { Check } from 'lucide-react';
import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for getting started",
      price: "0",
      features: [
        "Access to 10 free tools",
        "Basic templates",
        "Community support",
        "1 project per month",
      ],
      buttonText: "Get Started Free",
      isPopular: false,
    },
    {
      name: "Pro",
      description: "Best for professionals",
      price: "29",
      features: [
        "Access to all premium tools",
        "Unlimited templates",
        "Priority support",
        "Unlimited projects",
        "Cloud sync",
        "Advanced analytics",
      ],
      buttonText: "Start Pro Trial",
      isPopular: true,
    },
    {
      name: "Enterprise",
      description: "For teams and businesses",
      price: "99",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Custom branding",
      ],
      buttonText: "Contact Sales",
      isPopular: false,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-500 text-lg">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-center">
          {plans.map((plan, index) => (
            <div key={index} className={`relative p-8 rounded-3xl border transition-all duration-300 ${
                plan.isPopular
                  ? "bg-purple-600 text-white border-purple-600 shadow-xl scale-90 z-10 py-12"
                  : "bg-slate-50 text-slate-900 border-slate-100"
              }`}>
  <div className="card-body">
    
    <div className="flex justify-between">
      <h2 className="text-3xl font-bold">{plan.name}</h2>
      <span className="text-xl">{plan.price}/mo</span>
    </div>
    <div>{plan.description}</div>
    <ul className="space-y-4 mb-10">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                  <Check />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
    <div className="mt-6">
      <button className={`w-full py-4 rounded-full font-bold text-lg transition-colors ${
                  plan.isPopular
                    ? "bg-white text-purple-600 hover:bg-slate-50"
                    : "bg-purple-600 text-white hover:bg-purple-700"
                }`}>{plan.buttonText}</button>
    </div>
  </div>
</div>
          ))}
        </div>
      </div>
    </section>
  );
};



export default Pricing;