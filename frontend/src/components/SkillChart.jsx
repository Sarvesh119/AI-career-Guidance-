import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function SkillChart({ profile, recs }){
  const required = Array.from(new Set((recs.flatMap(r => r.career.requiredSkills || []) || [])));
  if(required.length === 0) return <p className="text-sm">No skills to chart yet.</p>;
  const userSkills = (profile.skills || []).map(s => s.toLowerCase());
  const data = {
    labels: required,
    datasets: [{
      label: 'Have skill',
      data: required.map(r => userSkills.includes(r) ? 1 : 0),
    }]
  };

  return <div className="mt-3"><Bar data={data} options={{indexAxis: 'y', scales: {x: {ticks:{stepSize:1}}}}} /></div>;
}
