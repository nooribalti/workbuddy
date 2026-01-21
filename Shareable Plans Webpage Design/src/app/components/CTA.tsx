import { Button } from '@/app/components/ui/button';
import { Mail } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function CTA() {
  return (
    <section className="py-24 px-6 text-white" style={{ background: 'linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(4, 167, 140, 1) 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl">
              Ready to Transform Your Team's Coworking Experience?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Join hundreds of Singapore teams already using shareable plans. Get started today 
              and give your team the coworking flexibility they deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-white text-[#004677] hover:bg-gray-100 px-8 py-6 text-lg border-0"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Sales
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {['bg-pink-500', 'bg-purple-500', 'bg-blue-500', 'bg-green-500'].map((color, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full ${color} border-2 border-white flex items-center justify-center text-xs`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div>Join 500+ teams</div>
                <div className="text-white/80">already using WorkBuddy</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-white/10 rounded-3xl blur-2xl"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2ODkyMzQxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Team meeting"
              className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}