import { motion } from 'motion/react';
import { Users, MapPin, Sparkles, ShieldCheck } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 bg-slate-50 text-center px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
            Building bridges between <span className="text-indigo-600">villages and colleges</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Peerlyn (GaavMitra) was created to help students find meaningful connections. Whether you're looking for someone from your hometown in a new city, or a study partner in your course, we make discovery simple and authentic.
          </p>
        </motion.div>
      </section>

      {/* Steps */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-200 -z-10"></div>

          {[
            {
              step: "01",
              title: "Create Your Profile",
              desc: "Sign up and add your details including your village, college, branch, and skills.",
              icon: Users
            },
            {
              step: "02",
              title: "Discover Matches",
              desc: "Our system finds students who share your background, academic path, or technical interests.",
              icon: Sparkles
            },
            {
              step: "03",
              title: "Connect & Grow",
              desc: "Reach out to peers, form study groups, or find mentors from your own community.",
              icon: MapPin
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="h-24 w-24 rounded-full bg-white border-4 border-slate-50 shadow-sm flex items-center justify-center mb-6 relative z-10">
                <item.icon className="h-10 w-10 text-indigo-600" />
              </div>
              <div className="text-indigo-600 font-bold text-sm tracking-widest uppercase mb-2">Step {item.step}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Why Peerlyn matters</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Moving to a new city for college can be daunting. Finding someone from your own village or district can provide immense comfort and guidance. Peerlyn bridges this gap, turning large, anonymous campuses into close-knit communities.
            </p>
            <ul className="space-y-4">
              {[
                "Find local guidance and mentorship",
                "Build a strong professional network early",
                "Collaborate on projects with skilled peers",
                "Stay connected to your roots"
              ].map((val, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-200">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
                  {val}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 absolute inset-0 blur-3xl"></div>
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <Users className="h-6 w-6 text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Community First</h4>
                  <p className="text-sm text-slate-400">Built for students, by students.</p>
                </div>
              </div>
              <p className="text-slate-300 italic">
                "Peerlyn helped me find a senior from my village who guided me through my first year of engineering. It's more than just a networking app; it's a support system."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
