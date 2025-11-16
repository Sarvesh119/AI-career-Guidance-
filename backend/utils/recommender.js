// Simple rule-based recommender: match user's skills/interests against career definitions

const careerCatalog = [
  {
    id: 'data_scientist',
    title: 'Data Scientist',
    description: 'Work with data, build models, and communicate insights.',
    requiredSkills: ['python', 'statistics', 'machine learning', 'data visualization']
  },
  {
    id: 'frontend_dev',
    title: 'Frontend Developer',
    description: 'Build responsive user interfaces with modern JS frameworks.',
    requiredSkills: ['html', 'css', 'javascript', 'react']
  },
  {
    id: 'ml_engineer',
    title: 'Machine Learning Engineer',
    description: 'Take ML models to production; engineering and MLOps.',
    requiredSkills: ['python', 'ml', 'docker', 'model deployment']
  },
  {
    id: 'product_manager',
    title: 'Product Manager',
    description: 'Define product roadmap and work with cross-functional teams.',
    requiredSkills: ['communication', 'roadmapping', 'data-driven decision']
  }
];

function scoreCareer(user, career) {
  const userSkills = (user.skills || []).map(s => s.toLowerCase());
  const userInterests = (user.interests || []).map(i => i.toLowerCase());

  let matched = 0;
  career.requiredSkills.forEach(rs => {
    if (userSkills.includes(rs) || userInterests.includes(rs)) matched++;
  });

  const titleWords = career.title.toLowerCase().split(/\s+/);
  titleWords.forEach(w => { if (userInterests.includes(w)) matched += 0.3; });

  const gap = career.requiredSkills.filter(rs => !userSkills.includes(rs));

  return { career, score: matched / career.requiredSkills.length, gap };
}

function recommendTopN(user, n = 3) {
  const scored = careerCatalog.map(c => scoreCareer(user, c));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, n);
}

module.exports = { recommendTopN, careerCatalog };
