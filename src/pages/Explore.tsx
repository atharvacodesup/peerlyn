import { motion, AnimatePresence } from 'motion/react';
import { useState, useMemo } from 'react';
import { Search, Filter, MapPin, BookOpen, ChevronDown, Bookmark, X, MessageCircle } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import { mockProfiles } from '../data/mockData';
import { Link } from 'react-router-dom';
import { useConnections } from '../context/ConnectionsContext';

export function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const { connectedIds, toggleConnect, savedIds, toggleSave } = useConnections();
  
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
  
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Header & Search */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Explore Students</h1>
            <p className="text-slate-600 mt-1">Discover peers across colleges and villages.</p>
          </div>
          <div className="flex w-full md:w-auto items-center gap-2">
            <div className="relative w-full md:w-80">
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProfiles.map((profile, idx) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col"
            >
              <div className="h-24 bg-gradient-to-r from-slate-100 to-slate-200 relative">
                 <div className="absolute -bottom-10 left-6">
                    <img 
                      src={profile.avatarUrl} 
                      alt={profile.name} 
                      className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-sm bg-white"
                      referrerPolicy="no-referrer"
                    />
                 </div>
              </div>
              
              <div className="pt-12 pb-6 px-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      <Link to={`/profile/${profile.id}`}>{profile.name}</Link>
                    </h3>
                    <p className="text-sm text-slate-500">
                      {profile.course} • {profile.year}
                      {profile.studentId && <span className="ml-2 bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-xs border border-slate-200">ID: {profile.studentId}</span>}
                    </p>
                    <div className="flex items-center text-sm text-indigo-600 font-medium mt-1.5">
                      <BookOpen className="h-4 w-4 mr-1.5 shrink-0" />
                      <span className="truncate">{profile.college}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-4 mb-6 flex-1">
                  <div className="flex items-center text-sm text-slate-600">
                    <MapPin className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
                    <span className="truncate">{profile.village}, {profile.district}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.slice(0, 3).map(skill => (
                      <Badge key={skill} variant="secondary" className="font-medium text-[10px] px-2 py-0.5 rounded-md">
                        {skill}
                      </Badge>
                    ))}
                    {profile.skills.length > 3 && (
                      <Badge variant="outline" className="font-medium text-[10px] px-2 py-0.5 rounded-md text-slate-500">
                        +{profile.skills.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex gap-2">
                  <Link to={`/profile/${profile.id}`} className="flex-1">
                    <Button variant="outline" className="w-full rounded-xl h-9 text-xs">View</Button>
                  </Link>
                  <WhatsAppButton 
                    phone={profile.phone}
                    className="flex-1 rounded-xl h-9 text-xs"
                  />
                  <Button 
                    className="flex-1 rounded-xl h-9 text-xs"
                    variant={connectedIds.has(profile.id) ? "secondary" : "default"}
                    onClick={() => toggleConnect(profile.id)}
                  >
                    {connectedIds.has(profile.id) ? 'Connected' : 'Connect'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="shrink-0 rounded-xl h-9 w-9"
                    onClick={() => toggleSave(profile.id)}
                    title={savedIds.has(profile.id) ? "Unsave Profile" : "Save Profile"}
                  >
                    <Bookmark className={`h-4 w-4 ${savedIds.has(profile.id) ? "fill-indigo-600 text-indigo-600" : "text-slate-400"}`} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="ghost" className="rounded-full">
            Load More <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
