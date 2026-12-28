import { body } from "express-validator";

export const signUpFormValidation = [
    body('firstName').trim().notEmpty().withMessage("First name is required"),

    body('lastName').trim().notEmpty().withMessage("Last name is required"),

    body('email').trim().isEmail().withMessage('Please add proper email').notEmpty().withMessage("Email is required"),

    body('password').isLength({ min: 8 }).withMessage('Password must be atleast 8 characters')
]


export const loginFormValidation = [
    body('email').trim().isEmail().withMessage('Please add proper email').notEmpty().withMessage("Email is required"),

    body('password').isLength({ min: 8 }).withMessage('Password must be atleast 8 characters')
]

