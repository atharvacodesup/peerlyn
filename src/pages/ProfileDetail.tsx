import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, BookOpen, Briefcase, Heart, MessageSquare, Share2, ArrowLeft, CheckCircle2, Edit3, Mail, Phone } from 'lucide-react';
import { mockProfiles, currentUser } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import { useConnections } from '../context/ConnectionsContext';

export function ProfileDetail() {
  const { id } = useParams();
  const profile = mockProfiles.find(p => p.id === id) || mockProfiles[0];
  const { connectedIds, toggleConnect } = useConnections();
  const isConnected = profile ? connectedIds.has(profile.id) : false;
  const isCurrentUser = profile.id === currentUser.id;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Cover Photo & Header */}
      <div className="h-64 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 relative">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-4 left-4">
          <Link to="/explore">
            <Button variant="secondary" size="icon" className="rounded-full bg-white/20 hover:bg-white/40 text-white border-none backdrop-blur-md">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-24 sm:-mt-32 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative shrink-0"
            >
              <img 
                src={profile.avatarUrl} 
                alt={profile.name} 
                className="h-32 w-32 sm:h-48 sm:w-48 rounded-full border-4 sm:border-8 border-slate-50 object-cover bg-white shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 h-6 w-6 sm:h-8 sm:w-8 bg-emerald-500 border-2 sm:border-4 border-slate-50 rounded-full"></div>
            </motion.div>
            
            <div className="flex-1 pb-2 sm:pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 flex items-center gap-2">
                    {profile.name}
                    <CheckCircle2 className="h-6 w-6 text-blue-500" />
                  </h1>
                  <p className="text-lg text-slate-600 mt-1">
                    {profile.course} • {profile.year}
                    {profile.studentId && <span className="ml-2 text-sm bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md border border-slate-200">ID: {profile.studentId}</span>}
                  </p>
                  <div className="flex items-center text-indigo-600 font-medium mt-2">
                    <BookOpen className="h-5 w-5 mr-2 shrink-0" />
                    <span>{profile.college}</span>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  {isCurrentUser && (
                    <Link to="/create-profile" state={{ profile }}>
                      <Button 
                        size="lg" 
                        variant="outline"
                        className="rounded-full px-6 shadow-sm bg-white"
                      >
                        <Edit3 className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                    </Link>
                  )}
                  {!isCurrentUser && (
                    <>
                      <WhatsAppButton 
                        phone={profile.phone}
                        size="lg"
                        className="rounded-full px-8 shadow-sm"
                      />
                      <Button 
                        size="lg" 
                        className="rounded-full px-8 shadow-sm"
                        onClick={() => toggleConnect(profile.id)}
                        variant={isConnected ? "secondary" : "default"}
                      >
                        {isConnected ? 'Connected' : 'Connect'}
                      </Button>
                    </>
                  )}
                  <Button variant="outline" size="icon" className="rounded-full h-12 w-12 bg-white" onClick={() => alert('Share link copied!')}>
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">About</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {profile.bio}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Location</p>
                    <p className="text-sm text-slate-500">{profile.village}, {profile.district}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Education</p>
                    <p className="text-sm text-slate-500">{profile.college}</p>
                    <p className="text-sm text-slate-500">{profile.branch}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-coral-500" /> Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map(interest => (
                  <Badge key={interest} variant="secondary" className="px-3 py-1 text-sm font-medium rounded-lg">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Activity */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-indigo-600" /> Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-3">
                {profile.skills.map(skill => (
                  <div key={skill} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 font-medium">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {(profile.email || profile.phone) && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Mail className="h-5 w-5 text-indigo-600" /> Contact Information
                </h3>
                <div className="space-y-4">
                  {profile.email && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-50 text-slate-600 rounded-lg shrink-0">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Email</p>
                        <a href={`mailto:${profile.email}`} className="text-sm text-indigo-600 hover:underline">{profile.email}</a>
                      </div>
                    </div>
                  )}
                  {profile.phone && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-50 text-slate-600 rounded-lg shrink-0">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Phone</p>
                        <a href={`tel:${profile.phone}`} className="text-sm text-indigo-600 hover:underline">{profile.phone}</a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Similar Profiles</h3>
                <Link to="/explore" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</Link>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockProfiles.filter(p => p.id !== profile.id).slice(0, 4).map(similar => (
                  <Link key={similar.id} to={`/profile/${similar.id}`}>
                    <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                      <img src={similar.avatarUrl} alt={similar.name} className="h-12 w-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-semibold text-slate-900 text-sm">{similar.name}</h4>
                        <p className="text-xs text-slate-500">{similar.college}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
