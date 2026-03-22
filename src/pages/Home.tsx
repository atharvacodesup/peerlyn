import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, MapPin, BookOpen, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { mockProfiles } from '../data/mockData';
import { cn } from '../lib/utils';

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-24 pb-32">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
              <Sparkles className="mr-2 h-4 w-4" />
              Discover your college network
            </div>
            <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Connect with students from your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">village & college</span>
            </h1>
            <p className="mb-10 text-lg text-slate-600 sm:text-xl leading-relaxed">
              Peerlyn helps you discover and network with students who share your roots, your branch, and your skills. Build meaningful connections that matter.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth">
                <Button size="lg" className="w-full sm:w-auto rounded-full px-8">
                  Create Profile <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/explore">
                <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-8">
                  Explore Students
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-indigo-600 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-indigo-200 font-medium">Active Students</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-indigo-200 font-medium">Villages Connected</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-indigo-200 font-medium">Colleges</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-indigo-200 font-medium">Matches Made</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">How Peerlyn Works</h2>
            <p className="mt-4 text-lg text-slate-600">A smarter way to build your academic and professional network.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: MapPin, title: "Find Local Peers", desc: "Discover students from your own village or district studying in different colleges." },
              { icon: BookOpen, title: "Academic Matches", desc: "Connect with seniors or peers from your branch and course for guidance." },
              { icon: Users, title: "Skill Networking", desc: "Find collaborators for your next project based on shared technical skills." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-3xl bg-white p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
                Meet students who share your journey
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our intelligent recommendation engine finds the best matches for you based on your background, current studies, and future goals.
              </p>
              <ul className="space-y-4 mb-8">
                {['Smart matching algorithm', 'Detailed student profiles', 'Skill-based discovery', 'Village & District filters'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <div className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/explore">
                <Button size="lg" className="rounded-full">View All Profiles</Button>
              </Link>
            </div>
            
            <div className="lg:w-1/2 relative w-full">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-100 to-blue-50 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
              <div className="grid grid-cols-2 gap-4 p-4">
                {mockProfiles.slice(0, 4).map((profile, idx) => (
                  <motion.div 
                    key={profile.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className={cn(
                      "relative rounded-2xl bg-white p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer",
                      idx % 2 !== 0 ? "mt-8" : ""
                    )}
                  >
                    <Link to={`/profile/${profile.id}`} className="absolute inset-0 z-10 rounded-2xl" />
                    <img src={profile.avatarUrl} alt={profile.name} className="w-16 h-16 rounded-full mb-3 object-cover" referrerPolicy="no-referrer" />
                    <h4 className="font-semibold text-slate-900 text-sm">{profile.name}</h4>
                    <p className="text-xs text-slate-500 mb-2">{profile.college}</p>
                    <div className="flex items-center gap-1 text-xs text-indigo-600 font-medium bg-indigo-50 px-2 py-1 rounded-md w-fit">
                      <MapPin className="w-3 h-3" /> {profile.village}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
