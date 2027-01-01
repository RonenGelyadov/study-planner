import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Course from '../models/Course.js';

export const editTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).send({ message: 'Invalid course id' });
  }

  try {
    const foundTask = await Task.findById(req.params.id);

    if (!foundTask) {
      return res.status(404).send({ message: 'Task not found' });
    }

    const foundCourse = await Course.findById(foundTask.course_id);

    if (String(foundCourse.user_id) !== req.user.userId) {
      return res.status(403).send({ message: 'You are not own this task' });
    }

    foundTask.set(req.validatedData);
    const updatedTask = await foundTask.save();

    res.status(200).send(updatedTask);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};

export const deleteTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).send({ message: 'Invalid course id' });
  }

  try {
    const foundTask = await Task.findById(req.params.id);

    if (!foundTask) {
      return res.status(404).send({ message: 'Task not found' });
    }

    const foundCourse = await Course.findById(foundTask.course_id);

    if (String(foundCourse.user_id) !== req.user.userId) {
      return res.status(403).send({ message: 'You are not own this task' });
    }

    await foundTask.deleteOne();

    res.status(200).send(foundTask);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};
