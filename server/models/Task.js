import { model, Schema } from 'mongoose';

const TaskSchema = new Schema({
  title: String,
  description: String,
  dueDate: Date,
  completed: { type: Boolean, default: false },
  course_id: {
    type: Schema.Types.ObjectId,
    index: true,
  },
});

const Task = model('tasks', TaskSchema);

export default Task;
