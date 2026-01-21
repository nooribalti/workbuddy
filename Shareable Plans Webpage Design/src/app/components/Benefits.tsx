import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Wallet, Clock, BarChart3, Lock, Globe, HeadphonesIcon } from 'lucide-react';

const benefits = [
  {
    icon: Wallet,
    title: 'Cost Effective',
    description: 'Save up to 40% compared to individual day-passes with bulk team pricing.',
  },
  {
    icon: Clock,
    title: 'Maximum Flexibility',
    description: 'Use passes when you need them. No monthly commitments or unused desk space.',
  },
  {
    icon: BarChart3,
    title: 'Usage Insights',
    description: 'Real-time analytics to track team coworking usage and optimize spending.',
  },
  {
    icon: Lock,
    title: 'Secure Access',
    description: 'Enterprise-grade security with role-based access control for admins.',
  },
  {
    icon: Globe,
    title: 'All Singapore Locations',
    description: 'Access any WorkBuddy coworking space across Singapore.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Priority Support',
    description: 'Dedicated support team to help your team stay productive.',
  },
];

export function Benefits() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl mb-6 text-[#004677]">
              Why Teams Choose Shareable Plans
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Built for modern teams who value flexibility, efficiency, and collaboration. 
              Get all the benefits of a dedicated workspace without the overhead.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="space-y-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#00A88C]/10 text-[#00A88C] mb-3">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg text-[#004677]">{benefit.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00A88C]/10 to-cyan-500/10 rounded-3xl blur-2xl"></div>
            <ImageWithFallback
              src="https://www.work-buddy.com/public/upload/ExploreUsImage/1630749685.jpg"
              alt="WorkBuddy coworking workspace"
              className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}