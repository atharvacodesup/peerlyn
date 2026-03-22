import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, BookOpen, Code, Bookmark, Search, Filter, X } from 'lucide-react';
import { mockProfiles } from '../data/mockData';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import { useState, useMemo } from 'react';
import { useConnections } from '../context/ConnectionsContext';

export function Recommendations() {
  const { connectedIds, toggleConnect, savedIds, toggleSave } = useConnections();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const allColleges = useMemo(() => Array.from(new Set(mockProfiles.map(p => p.college))).sort(), []);
  const allSkills = useMemo(() => Array.from(new Set(mockProfiles.flatMap(p => p.skills))).sort(), []);

  const toggleCollege = (college: string) => {
    setSelectedColleges(prev => prev.includes(college) ? prev.filter(c => c !== college) : [...prev, college]);
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

  const removeFilter = (type: 'college' | 'skill', value: string) => {
    if (type === 'college') {
      setSelectedColleges(prev => prev.filter(c => c !== value));
    } else {
      setSelectedSkills(prev => prev.filter(s => s !== value));
    }
  };

  const clearAllFilters = () => {
    setSelectedColleges([]);
    setSelectedSkills([]);
    setSearchQuery('');
  };

  const filteredProfiles = mockProfiles.filter(profile => {
    const matchesSearch = searchQuery === '' || 
                          profile.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          profile.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          profile.college.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (selectedColleges.length > 0 && !selectedColleges.includes(profile.college)) return false;
    if (selectedSkills.length > 0 && !selectedSkills.every(s => profile.skills.includes(s))) return false;
    
    return true;
  });

  // Mock categories
  const categories = [
    {
      title: "From your village (Gargoti)",
      icon: MapPin,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      profiles: filteredProfiles.filter(p => p.village === 'Gargoti' && p.id !== '1').slice(0, 10)
    },
    {
      title: "Same College (KIT)",
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      profiles: filteredProfiles.filter(p => p.college.includes('KIT') && p.id !== '1').slice(0, 10)
    },
    {
      title: "Same Branch (Computer Science)",
      icon: BookOpen,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
      profiles: filteredProfiles.filter(p => p.branch === 'Computer Science' && p.id !== '1').slice(0, 10)
    },
    {
      title: "Shared Skills (React, TS, Node.js)",
      icon: Code,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      profiles: filteredProfiles.filter(p => p.skills.some(s => ['React', 'TypeScript', 'Node.js'].includes(s)) && p.id !== '1').slice(0, 10)
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-600 mb-4">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your Matches</h1>
          <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
            We've found these students based on your profile. Connecting with peers who share your background or goals can help you grow.
          </p>
        </div>

        {/* Header & Search */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex w-full items-center gap-2">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search by name, skill, or college..." 
                className="pl-9 rounded-full bg-white shadow-sm border-slate-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button 
              variant={isFilterOpen ? "default" : "outline"} 
              size="icon" 
              className={`shrink-0 rounded-full ${!isFilterOpen && 'bg-white'}`}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Filter by College</h3>
                  <div className="flex flex-wrap gap-2">
                    {allColleges.map(college => (
                      <button
                        key={college}
                        onClick={() => toggleCollege(college)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                          selectedColleges.includes(college) 
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {college}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Filter by Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {allSkills.map(skill => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                          selectedSkills.includes(skill) 
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filters */}
        {(selectedColleges.length > 0 || selectedSkills.length > 0 || searchQuery) && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-500 mr-2">Active Filters:</span>
            {searchQuery && (
              <Badge variant="secondary" className="px-3 py-1 text-sm font-medium rounded-full bg-white border border-slate-200 text-slate-700 flex items-center gap-1">
                Search: {searchQuery}
                <button onClick={() => setSearchQuery('')} className="hover:text-slate-900"><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {selectedColleges.map(college => (
              <Badge key={college} variant="secondary" className="px-3 py-1 text-sm font-medium rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center gap-1">
                {college}
                <button onClick={() => removeFilter('college', college)} className="hover:text-indigo-900"><X className="h-3 w-3" /></button>
              </Badge>
            ))}
            {selectedSkills.map(skill => (
              <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm font-medium rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center gap-1">
                {skill}
                <button onClick={() => removeFilter('skill', skill)} className="hover:text-emerald-900"><X className="h-3 w-3" /></button>
              </Badge>
            ))}
            <button onClick={clearAllFilters} className="text-sm text-slate-500 hover:text-slate-900 underline ml-2">
              Clear All
            </button>
          </div>
        )}

        <div className="space-y-12">
          {categories.map((category, catIdx) => (
            <div key={category.title}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${category.bgColor} ${category.color}`}>
                  <category.icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">{category.title}</h2>
                <Badge variant="secondary" className="ml-2 rounded-full">{category.profiles.length}</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.profiles.map((profile, idx) => (
                  <motion.div
                    key={profile.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (catIdx * 0.1) + (idx * 0.1) }}
                    className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex gap-5 hover:shadow-md transition-shadow"
                  >
                    <img 
                      src={profile.avatarUrl} 
                      alt={profile.name} 
                      className="h-20 w-20 rounded-xl object-cover bg-slate-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <Link to={`/profile/${profile.id}`} className="font-bold text-slate-900 hover:text-indigo-600 truncate text-lg">
                          {profile.name}
                        </Link>
                        <Badge variant="accent" className="shrink-0 text-[10px] px-2 py-0">95% Match</Badge>
                      </div>
                      <p className="text-sm text-slate-500 truncate mt-0.5">{profile.course} • {profile.year}</p>
                      <div className="flex items-center text-xs text-indigo-600 font-medium mt-1">
                        <BookOpen className="h-3 w-3 mr-1 shrink-0" />
                        <span className="truncate">{profile.college}</span>
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {profile.skills.slice(0, 2).map(skill => (
                          <span key={skill} className="text-[10px] font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                            {skill}
                          </span>
                        ))}
                      </div>
                      
                      <div className="mt-4 flex gap-2">
                        <WhatsAppButton 
                          phone={profile.phone}
                          size="sm"
                          className="flex-1 rounded-lg h-8 text-xs"
                        />
                        <Button 
                          size="sm" 
                          className="flex-1 rounded-lg h-8 text-xs"
                          variant={connectedIds.has(profile.id) ? "secondary" : "default"}
                          onClick={() => toggleConnect(profile.id)}
                        >
                          {connectedIds.has(profile.id) ? 'Connected' : 'Connect'}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="shrink-0 rounded-lg h-8 w-8"
                          onClick={() => toggleSave(profile.id)}
                          title={savedIds.has(profile.id) ? "Unsave Profile" : "Save Profile"}
                        >
                          <Bookmark className={`h-3.5 w-3.5 ${savedIds.has(profile.id) ? "fill-indigo-600 text-indigo-600" : "text-slate-400"}`} />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {category.profiles.length === 0 && (
                  <div className="col-span-full py-8 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                    <p className="text-slate-500">No matches found in this category yet.</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
