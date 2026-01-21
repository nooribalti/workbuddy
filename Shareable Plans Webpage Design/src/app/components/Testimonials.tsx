import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Head of Operations',
    company: 'TechFlow Inc.',
    content: 'The shareable plans have been a game-changer for our distributed team in Singapore. We save thousands monthly while giving our team the coworking flexibility they need.',
    rating: 5,
    avatar: 'SC',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Founder',
    company: 'StartupLab',
    content: "Perfect for our growing startup. We started with 50 passes and scaled up to 80 as we grew. Having access to all WorkBuddy locations in Singapore is amazing.",
    rating: 5,
    avatar: 'MR',
  },
  {
    name: 'Emily Watson',
    role: 'Team Lead',
    company: 'Creative Studios',
    content: 'Love the analytics dashboard. We can finally track coworking usage and optimize our spending. The ROI is clear.',
    rating: 5,
    avatar: 'EW',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-[#00A88C]/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-[#004677]">
            Loved by Teams Everywhere
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join hundreds of teams who have transformed their workspace strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00A88C] to-cyan-500 flex items-center justify-center text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm text-[#004677]">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}