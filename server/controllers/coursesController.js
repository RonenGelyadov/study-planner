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
    const { user_id, ...courseWithoutUserId } = newCourse._doc;
    res.status(201).send(courseWithoutUserId);
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};

export const editCourse = async (req, res) => {};

export const deleteCourse = async (req, res) => {};
