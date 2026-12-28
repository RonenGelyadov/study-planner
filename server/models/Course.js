import { model, Schema } from 'mongoose';

const CourseSchema = new Schema({
  name: String,
  description: { type: String, default: '' },
  user_id: {
    type: Schema.Types.ObjectId,
    index: true,
  },
});

const Course = model('courses', CourseSchema);

export default Course;
