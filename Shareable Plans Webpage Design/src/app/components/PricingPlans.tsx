import { Button } from '@/app/components/ui/button';
import { Check, Users, Calendar, Zap, Shield, Mail } from 'lucide-react';

const plans = [
  {
    name: 'Starter Team',
    dayPasses: 50,
    price: 799,
    pricePerPass: 15.98,
    description: 'Perfect for small teams just getting started',
    features: [
      'Share among up to 5 team members',
      'Valid for 6 months',
      'Access to all Singapore locations',
      'High-speed WiFi',
      'Meeting room credits: 5 hours',
      'Priority support',
    ],
    popular: false,
    color: 'blue',
  },
  {
    name: 'Growth Team',
    dayPasses: 80,
    price: 1199,
    pricePerPass: 14.99,
    description: 'Ideal for growing teams with regular workspace needs',
    features: [
      'Share among up to 10 team members',
      'Valid for 8 months',
      'Access to all Singapore locations',
      'High-speed WiFi',
      'Meeting room credits: 10 hours',
      'Priority support',
      'Dedicated account manager',
      'Team analytics dashboard',
    ],
    popular: true,
    color: 'indigo',
  },
];

export function PricingPlans() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-[#004677]">
            Choose Your Team Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Flexible pricing designed to grow with your team. All plans include shareable day-passes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border-2 p-8 ${
                plan.popular
                  ? 'border-[#00A88C] shadow-xl scale-105 bg-[#00A88C]/5'
                  : 'border-gray-200 hover:border-[#00A88C] hover:shadow-lg'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#00A88C] text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl mb-2 text-[#004677]">{plan.name}</h3>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl text-[#004677]">${plan.price}</span>
                  <span className="text-gray-600">/plan</span>
                </div>
                <div className="flex items-center gap-2 text-[#00A88C] mb-1">
                  <Calendar className="h-4 w-4" />
                  <span className="text-lg">{plan.dayPasses} Day Passes</span>
                </div>
                <div className="text-sm text-gray-500">
                  ${plan.pricePerPass} per day-pass
                </div>
              </div>

              <Button
                className={`w-full mb-6 ${
                  plan.popular
                    ? 'bg-[#00A88C] hover:bg-[#00A88C]/90 text-white'
                    : 'bg-[#004677] hover:bg-[#004677]/90 text-white'
                }`}
                size="lg"
              >
                Get Started
              </Button>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#00A88C] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Custom Plan Card */}
          <div className="relative rounded-2xl border-2 border-dashed border-gray-300 p-8 flex flex-col items-center justify-center text-center hover:border-[#00A88C] hover:shadow-lg transition-all duration-300 bg-gray-50/50">
            <div className="w-16 h-16 rounded-full bg-[#00A88C]/10 flex items-center justify-center mb-6">
              <Mail className="h-8 w-8 text-[#00A88C]" />
            </div>
            <h3 className="text-2xl mb-4 text-[#004677]">Custom</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Need a custom plan for larger teams?
            </p>
            <Button className="bg-[#00A88C] hover:bg-[#00A88C]/90 text-white" size="lg">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}