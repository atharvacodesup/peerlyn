import { motion } from 'motion/react';
import { Bell, Shield, User, Sliders, LogOut, Bookmark, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useConnections } from '../context/ConnectionsContext';
import { mockProfiles } from '../data/mockData';

export function Settings() {
  const [activeTab, setActiveTab] = useState('Profile');
  const navigate = useNavigate();
  const { savedIds, toggleSave } = useConnections();
  const savedProfilesList = mockProfiles.filter(p => savedIds.has(p.id));

  const handleSignOut = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">Settings</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-1">
            {[
              { name: 'Profile', icon: User },
              { name: 'Saved Profiles', icon: Bookmark },
              { name: 'Preferences', icon: Sliders },
              { name: 'Notifications', icon: Bell },
              { name: 'Privacy & Security', icon: Shield },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                  activeTab === item.name 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </button>
            ))}
            
            <div className="pt-8">
              <button 
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3 space-y-6">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-6">{activeTab}</h2>
              
              {activeTab === 'Preferences' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-slate-900">Show me students from my village</h3>
                      <p className="text-sm text-slate-500">Prioritize matches from your hometown.</p>
                    </div>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 cursor-pointer">
                      <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition"></span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-slate-900">Show me students from my college</h3>
                      <p className="text-sm text-slate-500">Find peers in your current institution.</p>
                    </div>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 cursor-pointer">
                      <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition"></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-slate-900">Skill-based matching</h3>
                      <p className="text-sm text-slate-500">Recommend profiles with similar technical skills.</p>
                    </div>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 cursor-pointer">
                      <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition"></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-slate-900">Profile Visibility</h3>
                      <p className="text-sm text-slate-500">Allow others to find me in search.</p>
                    </div>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-200 cursor-pointer">
                      <span className="inline-block h-4 w-4 translate-x-1 rounded-full bg-white transition"></span>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'Saved Profiles' && (
                <div className="space-y-6">
                  {savedProfilesList.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl">
                      <Bookmark className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                      <h3 className="text-lg font-medium text-slate-900">No saved profiles yet</h3>
                      <p className="text-slate-500 mt-1 mb-4">Profiles you save will appear here for easy access.</p>
                      <Link to="/explore">
                        <Button variant="outline">Explore Students</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {savedProfilesList.map(profile => (
                        <div key={profile.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-sm transition-all bg-white">
                          <img src={profile.avatarUrl} alt={profile.name} className="h-14 w-14 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <Link to={`/profile/${profile.id}`}>
                              <h4 className="font-semibold text-slate-900 text-sm truncate hover:text-indigo-600">{profile.name}</h4>
                            </Link>
                            <p className="text-xs text-slate-500 truncate">{profile.college}</p>
                            <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                              <MapPin className="w-3 h-3" /> {profile.village}
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="shrink-0 text-slate-400 hover:text-red-500 hover:bg-red-50"
                            onClick={() => toggleSave(profile.id)}
                            title="Remove from saved"
                          >
                            <Bookmark className="h-4 w-4 fill-current" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {activeTab !== 'Preferences' && activeTab !== 'Saved Profiles' && (
                <div className="py-12 text-center">
                  <p className="text-slate-500">Settings for {activeTab} will appear here.</p>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <Button onClick={() => alert('Settings saved!')}>Save Changes</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
