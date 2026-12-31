import Joi from 'joi';

const courseSchema = Joi.object({
  name: Joi.string().trim().min(2).max(256).required(),
  description: Joi.string().trim().allow(''),
});

export default courseSchema;
