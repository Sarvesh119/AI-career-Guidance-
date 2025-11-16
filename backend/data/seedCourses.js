// Run with: npm run seed
const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('../models/Course');

const courses = [
  {
    title: 'Intro to Python',
    provider: 'Coursera',
    url: 'https://www.coursera.org/learn/python',
    topics: ['python', 'programming', 'basics'],
    level: 'Beginner'
  },
  {
    title: 'Machine Learning by Andrew Ng',
    provider: 'Coursera',
    url: 'https://www.coursera.org/learn/machine-learning',
    topics: ['machine learning', 'ml', 'math', 'algorithms'],
    level: 'Intermediate'
  },
  {
    title: 'Frontend Foundations',
    provider: 'YouTube',
    url: 'https://www.youtube.com/results?search_query=frontend+development+course',
    topics: ['html', 'css', 'javascript', 'react'],
    level: 'Beginner'
  },
  {
    title: 'Data Structures & Algorithms',
    provider: 'Coursera',
    url: 'https://www.coursera.org/specializations/data-structures-algorithms',
    topics: ['dsa', 'algorithms', 'problem solving'],
    level: 'Intermediate'
  }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_careers')
  .then(async () => {
    console.log('connected. seeding courses...');
    await Course.deleteMany({});
    await Course.insertMany(courses);
    console.log('seed complete');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
