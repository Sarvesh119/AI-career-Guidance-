import React, { useContext, useState, useEffect } from 'react';
import { saveProfile, loadProfile } from '../services/storage';
import { saveProfileToServer } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Profile(){
  const nav = useNavigate();
  const existing = loadProfile() || {};
  const [name, setName] = useState(existing.name || '');
  const [education, setEducation] = useState(existing.education || '');
  const [interests, setInterests] = useState((existing.interests || []).join(', '));
  const [skills, setSkills] = useState((existing.skills || []).join(', '));
  const { user } = useContext(AuthContext);

  useEffect(()=>{
    if(user && !name) {
      // If user present and name empty, prefill
      setName(user.name || '');
    }
  }, [user]);

  const submit = async e => {
    e.preventDefault();
    const profile = {
      name,
      education,
      interests: interests.split(',').map(s => s.trim()).filter(Boolean),
      skills: skills.split(',').map(s => s.trim().toLowerCase()).filter(Boolean)
    };
    saveProfile(profile);
    try { await saveProfileToServer(profile); } catch (err) { console.warn('Server save failed, using local only'); }
    nav('/dashboard');
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create your profile</h2>
      <form onSubmit={submit} className="space-y-4">
        <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded" />
        <input value={education} onChange={e=>setEducation(e.target.value)} placeholder="Highest education" className="w-full p-2 border rounded" />
        <input value={interests} onChange={e=>setInterests(e.target.value)} placeholder="Interests (comma separated)" className="w-full p-2 border rounded" />
        <input value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Skills (comma separated)" className="w-full p-2 border rounded" />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save & Analyze</button>
        </div>
      </form>
    </div>
  );
}
