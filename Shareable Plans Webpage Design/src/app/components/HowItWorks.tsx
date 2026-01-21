import { Users, CreditCard, Share2, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: CreditCard,
    title: 'Choose Your Plan',
    description: 'Select the day-pass package that fits your team size and coworking needs.',
    color: 'bg-[#00A88C]/10 text-[#00A88C]',
  },
  {
    icon: Users,
    title: 'Add Team Members',
    description: 'Invite your team members to share the day-passes from one central pool.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Share2,
    title: 'Book Coworking Space',
    description: 'Team members can book coworking space days as needed, using the shared passes.',
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    icon: TrendingUp,
    title: 'Track Usage',
    description: 'Monitor team usage and remaining passes through your dashboard.',
    color: 'bg-green-100 text-green-600',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-[#004677]">
            How Shareable Plans Work
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your team up and running in minutes with our simple four-step process.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-teal-300 to-transparent"></div>
              )}
              <div className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${step.color} mb-4`}>
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="absolute top-6 right-6 text-6xl opacity-5">
                  {index + 1}
                </div>
                <h3 className="text-xl mb-3 text-[#004677]">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}