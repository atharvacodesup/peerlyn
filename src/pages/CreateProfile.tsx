import { motion } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Camera, MapPin, Book, Briefcase, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserProfile } from '../types';

export function CreateProfile() {
  const navigate = useNavigate();
  const location = useLocation();
  const editProfile = location.state?.profile as UserProfile | undefined;

  const [name, setName] = useState(editProfile?.name || '');
  const [studentId, setStudentId] = useState(editProfile?.studentId || `STU-${Math.floor(Math.random() * 100000)}`);
  const [email, setEmail] = useState(editProfile?.email || '');
  const [phone, setPhone] = useState(editProfile?.phone || '');
  const [village, setVillage] = useState(editProfile?.village || '');
  const [district, setDistrict] = useState(editProfile?.district || '');
  const [college, setCollege] = useState(editProfile?.college || '');
  const [course, setCourse] = useState(editProfile?.course || '');
  const [branch, setBranch] = useState(editProfile?.branch || '');
  const [year, setYear] = useState(editProfile?.year || '');
  const [bio, setBio] = useState(editProfile?.bio || '');
  const [skills, setSkills] = useState<string[]>(editProfile?.skills || ['React', 'JavaScript']);
  const [skillInput, setSkillInput] = useState('');

  const isEditMode = !!editProfile;

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {isEditMode ? 'Edit Your Profile' : 'Complete Your Profile'}
          </h1>
          <p className="mt-2 text-slate-600">
            {isEditMode ? 'Update your information below.' : 'Tell us about yourself to find the best matches.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-200"
          >
            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); navigate(isEditMode ? `/profile/${editProfile.id}` : '/explore'); }}>
              <input type="hidden" name="studentId" value={studentId} />
              
              {/* Photo Upload */}
              <div className="flex items-center gap-6">
                <div className="h-24 w-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:border-indigo-400 transition-colors cursor-pointer overflow-hidden">
                  {editProfile?.avatarUrl ? (
                    <img src={editProfile.avatarUrl} alt="Avatar" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <Camera className="h-8 w-8" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-900">Profile Photo</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-3">JPG, GIF or PNG. Max size of 5MB.</p>
                  <Button type="button" variant="outline" size="sm">Upload Photo</Button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Full Name</label>
                <Input placeholder="e.g. Aditya Patil" value={name} onChange={e => setName(e.target.value)} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Email Address</label>
                  <Input type="email" placeholder="e.g. aditya@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Phone Number</label>
                  <Input type="tel" placeholder="e.g. +91 98765 43210" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-slate-400" /> Village / Town
                  </label>
                  <Input placeholder="e.g. Gargoti" value={village} onChange={e => setVillage(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">District</label>
                  <Input placeholder="e.g. Kolhapur" value={district} onChange={e => setDistrict(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Book className="h-4 w-4 text-slate-400" /> College
                  </label>
                  <Input placeholder="e.g. KIT College of Engineering" value={college} onChange={e => setCollege(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Course</label>
                  <Input placeholder="e.g. B.Tech" value={course} onChange={e => setCourse(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Branch</label>
                  <Input placeholder="e.g. Computer Science" value={branch} onChange={e => setBranch(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Year</label>
                  <Input placeholder="e.g. 3rd Year" value={year} onChange={e => setYear(e.target.value)} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-slate-400" /> Skills
                </label>
                <Input 
                  placeholder="Type a skill and press Enter..." 
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleAddSkill}
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {skills.map(skill => (
                    <span key={skill} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="text-indigo-400 hover:text-indigo-600">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Bio</label>
                <textarea 
                  className="flex w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 min-h-[100px] resize-y"
                  placeholder="Write a short bio about yourself..."
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-slate-100">
                {!isEditMode && <Button type="button" variant="ghost" onClick={() => navigate('/explore')}>Skip for now</Button>}
                {isEditMode && <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>}
                <Button type="submit" className="px-8">{isEditMode ? 'Save Changes' : 'Save Profile'}</Button>
              </div>
            </form>
          </motion.div>

          {/* Preview Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Profile Preview</h3>
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-indigo-500 to-blue-500"></div>
                <div className="relative mt-8 flex flex-col items-center">
                  <div className="h-24 w-24 rounded-full border-4 border-white bg-slate-100 flex items-center justify-center mb-4 overflow-hidden">
                    {editProfile?.avatarUrl ? (
                      <img src={editProfile.avatarUrl} alt="Avatar" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <Camera className="h-8 w-8 text-slate-300" />
                    )}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{name || 'Your Name'}</h4>
                  <p className="text-sm text-slate-500 mb-4">{college || 'Your College'}</p>
                  
                  <div className="w-full space-y-3">
                    <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                      <MapPin className="h-4 w-4 text-indigo-500" /> {village || 'Village Name'}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                      <Book className="h-4 w-4 text-indigo-500" /> {branch || 'Branch'} {year ? `• ${year}` : ''}
                    </div>
                  </div>

                  <div className="w-full mt-6">
                    <h5 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">Skills</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">
                          {skill}
                        </span>
                      ))}
                      {skills.length > 3 && (
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">
                          +{skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
