import mongoose from 'mongoose';
import Course from '../models/Course.js';

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({ user_id: req.user.userId });
    res.status(200).send(courses);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};

export const addCourse = async (req, res) => {
  const courseData = {
    name: req.validatedData.name,
    description: req.validatedData.description,
    user_id: req.user.userId,
  };

  try {
    const course = new Course(courseData);
    const newCourse = await course.save();
    const { user_id, ...courseWithoutUserId } = newCourse.toObject();

    res.status(201).send(courseWithoutUserId);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};

export const editCourse = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).send({ message: 'Invalid course id' });
  }

  try {
    const foundCourse = await Course.findById(req.params.id);

    if (!foundCourse) {
      return res.status(404).send({ message: 'Course not found' });
    }

    if (String(foundCourse.user_id) !== req.user.userId) {
      return res.status(403).send({ message: 'You are not own this course' });
    }

    foundCourse.name = req.validatedData.name;
    foundCourse.description = req.validatedData.description;

    await foundCourse.save();
    const { user_id, ...courseWithoutUserId } = foundCourse.toObject();

    res.status(200).send(courseWithoutUserId);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};

export const deleteCourse = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).send({ message: 'Invalid course id' });
  }

  try {
    const foundCourse = await Course.findById(req.params.id);

    if (!foundCourse) {
      return res.status(404).send({ message: 'Course not found' });
    }

    if (String(foundCourse.user_id) !== req.user.userId) {
      return res.status(403).send({ message: 'You are not own this course' });
    }

    await foundCourse.deleteOne();
    const { user_id, ...courseWithoutUserId } = foundCourse.toObject();

    res.status(200).send(courseWithoutUserId);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};
