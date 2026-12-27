import { Router } from "express";
import { validationResult } from "express-validator";
import { db } from '../db/db.js'
import { userTable } from '../models/userModel.js';
import { signUpFormValidation } from '../validator/user.validation.js'
import { eq } from "drizzle-orm";


const userRoutes = Router();
userRoutes.post('/signup', signUpFormValidation, async (req, res) => {
    const errors = validationResult(req);
    // var errorStack = [];
    if (!errors.isEmpty()) {
        // const arrayErrors = errors.array();
        // console.log(errors)
        // for (const item of arrayErrors) {
        //     errorStack.push(item.msg);
        // }
        const messages = errors.array().map((error) => error.msg)
        return res.status(400).json({
            // error: errors.array()[0]
            error: messages
        })
    }
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const email = req.body.email.trim().toLowerCase();

    // const [isExist] = await db.select().from(userTable).where(eq(userTable.email, email));
    // try {
    //     if (isExist) {
    //         return res.status(400).json({
    //             message: `User with email id: ${email} already exist, please login`
    //         })
    //     }
    // } catch (error) {
    //     return res.status(400).json({
    //         error: `Something went wrong: ${error.message}`
    //     })
    // }
    // try {

    try {
        const [user] = await db.insert(userTable).values({
            firstName,
            lastName,
            email
            // }).returning({
            //     id: userTable.id
            // })
        }).returning()

        res.status(201).json({
            message: "User created successfully",
            details: user
        })
    } catch (error) {

        console.log(error.cause.code);

        const pgErrorCode = error.cause?.code ?? error.code;
        if (pgErrorCode === '23505') {
            return res.status(409).json({
                message: "Email already registered, please login"
            })
        }
        console.error(error);
        return res.status(500).json({ message: "Something went wrong" });
    }

})



export default userRoutes;