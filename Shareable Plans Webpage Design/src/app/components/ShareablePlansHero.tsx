import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function ShareablePlansHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#00A88C]/10 to-cyan-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-[#00A88C] text-white rounded-full text-sm">
              New Feature
            </div>
            <h1 className="text-5xl md:text-6xl tracking-tight text-[#004677]">
              Shareable Plans for Your Team
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Empower your team with flexible day-passes that can be shared among members. 
              Perfect for Singapore-based teams who need coworking space flexibility without the commitment.
            </p>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl text-[#004677]">500+</div>
                <div className="text-sm text-gray-600">Teams</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl text-[#004677]">50k+</div>
                <div className="text-sm text-gray-600">Day Passes Used</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl text-[#004677]">98%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00A88C]/20 to-cyan-500/20 rounded-3xl blur-3xl"></div>
            <ImageWithFallback 
              src="https://www.work-buddy.com/public/upload/TopSlider/1629809053.Image00005.jpg"
              alt="WorkBuddy coworking space"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}