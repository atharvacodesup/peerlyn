import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Users className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">peerlyn</span>
          </div>
          
          <div className="flex gap-6 text-sm text-slate-500">
            <Link to="/about" className="hover:text-slate-900 transition-colors">About</Link>
            <Link to="/explore" className="hover:text-slate-900 transition-colors">Explore</Link>
            <Link to="/auth" className="hover:text-slate-900 transition-colors">Sign In</Link>
          </div>
          
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} peerlyn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
