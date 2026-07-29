import joi from "joi";

export const registrationValidation = joi.object({
  username: joi.string().trim().min(3).max(40).required().messages({
    "string.empty": "Username is required",
    "string.min": "Username must be at least 3 characters",
    "any.required": "Username is required",
  }),
  email: joi.string().trim().email().lowercase().required().messages({
    "string.email": "Please enter a valid email",
    "string.empty": "Email is required",
    "any.required": "Email is required",
  }),
  password: joi.string().min(8).required().messages({
    "string.min": "Password must be at least 8 characters",
    "string.empty": "Password is required",
    "any.required": "Password is required",
  }),
});

export const loginValidation = joi.object({
  email: joi.string().email().required(),
  password: joi.string().required(),
});
