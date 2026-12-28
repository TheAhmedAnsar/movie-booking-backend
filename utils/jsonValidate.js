import jwt from 'jsonwebtoken';
import 'dotenv/config'


const secret_key = process.env.JWT_SECRET;

export function signJsonPayload(payload) {
    const data = jwt.sign(payload, secret_key, { algorithm: 'HS256', expiresIn: '15min' });
    return data;
}

export function validateJsonPayload(token) {
    try {
        const data = jwt.verify(token, secret_key, { algorithms: ['HS256'] });
        return data;
    } catch (error) {
        throw error
    }
}
