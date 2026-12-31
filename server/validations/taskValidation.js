import Joi from 'joi';

const taskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(256).required(),
  description: Joi.string().trim().required(),
  dueDate: Joi.date().required(),
});

export default taskSchema;
