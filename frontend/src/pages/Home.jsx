import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <h1 className="text-4xl font-bold mb-4">Find your ideal career path</h1>
        <p className="mb-4 text-lg">Personalized career recommendations, skill gap analysis, and tailored learning resources.</p>
        <Link to="/signup" className="px-4 py-2 bg-blue-600 text-white rounded">Get Started</Link>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">Top features</h3>
        <ul className="list-disc ml-6">
          <li>Skill gap analysis</li>
          <li>Career recommendations</li>
          <li>Gemini-powered chatbot</li>
          <li>Downloadable career report</li>
        </ul>
      </div>
    </div>
  );
}
