import Joi from 'joi';

const newTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(256).required(),
  description: Joi.string().trim().required(),
  dueDate: Joi.date().required(),
});

const editTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(256).required(),
  description: Joi.string().trim().required(),
  dueDate: Joi.date().required(),
  completed: Joi.boolean().required(),
});

export { newTaskSchema, editTaskSchema };
