import { validateJsonPayload } from "../utils/jsonValidate.js";

export function verifyAuthToken(req, res, next) {
    const authorizationToken = req.headers.authorization;

    if (!authorizationToken || !authorizationToken.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Auth token is required'
        })
    }
    // Bearer kbnfksnksdf

    const token = authorizationToken.split(" ")[1];
    try {
        const verifyJWTToken = validateJsonPayload(token);
        req.user = verifyJWTToken;
        return next();
    } catch (error) {
        return res.status(401).json(
            {
                message: error
            }
        )
    }


}