import Joi from 'joi';

const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)/;

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(256).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(7).max(50).required().pattern(passwordPattern).messages({
    'string.min': 'Password must be at least {#limit} characters.',
    'string.max': 'Password must be at most {#limit} characters.',
    'string.pattern.base': 'Password must include a letter and a number.',
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(7).max(50).required(),
});

export { registerSchema, loginSchema };
