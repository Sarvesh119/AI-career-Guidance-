const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CourseSchema = new Schema({
  title: String,
  provider: String,
  url: String,
  topics: [String],
  level: String
});

module.exports = mongoose.model('Course', CourseSchema);
