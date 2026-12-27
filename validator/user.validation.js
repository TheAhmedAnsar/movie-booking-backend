import { body } from "express-validator";

export const signUpFormValidation = [
    body('firstName').trim().notEmpty().withMessage("First name is required"),

    body('lastName').trim().notEmpty().withMessage("Last name is required"),

    body('email').trim().isEmail().withMessage('Please add proper email').notEmpty().withMessage("Email is required"),
]