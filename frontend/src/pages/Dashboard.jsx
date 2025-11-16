import React, { useEffect, useState, useRef } from 'react';
import { loadProfile, saveProfile } from '../services/storage';
import { getRecommendations, getProfile } from '../services/api';
import RecommendationCard from '../components/RecommendationCard';
import SkillChart from '../components/SkillChart';
import CareerReport from '../components/CareerReport';
import Chatbot from '../components/Chatbot';

export default function Dashboard() {
  const [profile, setProfile] = useState(loadProfile());
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const reportRef = useRef();

  // ✅ Load profile from backend if not in localStorage
  useEffect(() => {
    async function fetchProfile() {
      if (profile) return; // already loaded
      try {
        const data = await getProfile(); // backend call
        setProfile(data);
        saveProfile(data); // cache locally for next time
      } catch (err) {
        console.warn('Could not load profile:', err.message);
      }
    }
    fetchProfile();
  }, []);

  // ✅ Get recommendations once profile is ready
  useEffect(() => {
    async function run() {
      if (!profile) return;
      try {
        const data = await getRecommendations(profile);
        setRecs(data);
      } catch (err) {
        console.error('Recommendation fetch failed, using fallback:', err.message);
        const local = (await import('../utils/localRecommender.js')).recommendTopN(profile, 3);
        setRecs(local);
      } finally {
        setLoading(false);
      }
    }
    run();
  }, [profile]);

  if (!profile) {
    return (
      <div className="text-center text-gray-700 mt-10">
        No profile found. Please create one on the home page.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Top Career Recommendations</h3>
          <CareerReport
            reportRef={reportRef}
            filename={`${profile.name || 'report'}-career-report.pdf`}
          />
        </div>

        <div ref={reportRef} className="bg-white p-4 rounded shadow">
          <div className="mb-4">
            <h4 className="font-semibold">Profile</h4>
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>Education:</strong> {profile.education}</p>
            <p><strong>Interests:</strong> {(profile.interests || []).join(', ')}</p>
            <p><strong>Skills:</strong> {(profile.skills || []).join(', ')}</p>
          </div>

          {loading ? (
            <p>Analyzing...</p>
          ) : (
            recs.map((r, i) => <RecommendationCard key={i} result={r} />)
          )}
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h4 className="font-semibold">Skill Gap Chart</h4>
        <SkillChart profile={profile} recs={recs} />
      </div>

      <Chatbot />
    </div>
  );
}
