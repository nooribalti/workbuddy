import { Button } from '@/app/components/ui/button';
import { Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/90">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="/" className="text-2xl text-blue-600">
              Work Buddy
            </a>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
                Locations
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
                Pricing
              </a>
              <a href="#" className="text-blue-600">
                Shareable Plans
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
                For Teams
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
                Resources
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex">
              Sign In
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Get Started
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
