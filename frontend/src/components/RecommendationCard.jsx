import React from 'react';

export default function RecommendationCard({ result }){
  const { career, score, gap, courses = [] } = result;
  return (
    <div className="bg-white p-4 rounded shadow my-3">
      <h4 className="text-lg font-bold">{career.title} <span className="text-sm text-gray-500">({(score*100).toFixed(0)}%)</span></h4>
      <p className="text-sm text-gray-700">{career.description}</p>
      <div className="mt-2">
        <strong>Skill gaps:</strong> {gap.length ? gap.join(', ') : 'None — good fit!'}
      </div>
      {courses.length > 0 && (
        <div className="mt-2">
          <strong>Suggested courses:</strong>
          <ul className="list-disc ml-6">
            {courses.map((c, idx) => (
              <li key={idx}><a href={c.url} target="_blank" rel="noreferrer">{c.title} — {c.provider}</a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
