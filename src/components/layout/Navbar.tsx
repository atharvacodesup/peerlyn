import { Link, useLocation } from 'react-router-dom';
import { Users, Home, Search, User, Settings, Menu, X, Sparkles, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

export function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Explore', path: '/explore', icon: Search },
    { name: 'Matches', path: '/recommendations', icon: Sparkles },
    { name: 'About', path: '/about', icon: Users },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Users className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">peerlyn</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex md:items-center md:gap-4">
          <Link to="/settings" className="text-slate-500 hover:text-slate-900">
            <Settings className="h-5 w-5" />
          </Link>
          <Link to="/profile/1">
            <div className="h-8 w-8 overflow-hidden rounded-full border-2 border-slate-200">
              <img src="https://picsum.photos/seed/aditya/200/200" alt="Profile" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </Link>
          <Link to="/auth">
             <Button variant="default" size="sm">Sign In</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-slate-500 hover:text-slate-900 focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    isActive 
                      ? "bg-indigo-50 text-indigo-700" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
            <div className="my-2 h-px bg-slate-100" />
            <Link
              to="/profile/1"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <User className="h-5 w-5" />
              My Profile
            </Link>
            <Link
              to="/settings"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
             <Link
              to="/auth"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2"
            >
              <Button className="w-full">Sign In</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
