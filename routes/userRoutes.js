import { Router } from "express";
import { validationResult } from "express-validator";
import { db } from '../db/db.js'
import { userTable } from '../models/userModel.js';
import { signUpFormValidation, loginFormValidation } from '../validator/user.validation.js'
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { signJsonPayload } from "../utils/jsonValidate.js";
import { verifyAuthToken } from "../middleware/auth.js";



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
    const password = req.body.password;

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

        const passwordHash = await bcrypt.hash(password, 10);

        console.log(password + ' ' + passwordHash)

        const [user] = await db.insert(userTable).values({
            firstName,
            lastName,
            email,
            passwordHash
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


// userRoutes.post('/login/test', verifyAuthToken, async (req, res) => {
//     return res.status(200).json({
//         user: req.user
//     })
// })

userRoutes.post('/login', loginFormValidation, async (req, res) => {

    const errors = validationResult(req);
    if (!errors) {
        const messages = errors.array().map((error) => error.msg)
        return res.status(400).json({
            error: messages
        })
    }
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;
    console.table([email, password])

    const [userDetails] = await db.select({
        id: userTable.id,
        firstName: userTable.firstName,
        lastName: userTable.lastName,
        passwordHash: userTable.passwordHash
    }).from(userTable).where(
        eq(email, userTable.email)
    )
    // console.log(userDetails)

    try {
        const isMatch = await bcrypt.compare(password, userDetails.passwordHash);

        if (isMatch) {
            console.log(`Inside of isMatch ${userDetails.id}`)
            const userJwtToken = await signJsonPayload({
                id: userDetails.id,
                firstName: userDetails.firstName,
                lastName: userDetails.lastName
            })

            console.log(userJwtToken)
            return res.status(200).json({
                status: "Logged in",
                token: userJwtToken,
                firstName: userDetails.firstName,
                lastName: userDetails.lastName
            })
        }
        else {
            return res.status(401).json({
                error: "Please input correct password"
            })
        }

    } catch (error) {
        return res.status(500).json({
            error: error.message
        })
    }



})

export default userRoutes;