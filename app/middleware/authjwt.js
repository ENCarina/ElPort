import jwt from 'jsonwebtoken';
import db from '../models/modrels.js';
import dotenvFlow from 'dotenv-flow';
dotenvFlow.config()

const verifyToken = (req, res, next) => {
    let authData = req.headers.authorization;
    if(!authData) {
        return res.status(403).send({
            message: 'No token provided!'
        })
    }
    let token = authData.split(' ')[1];
 
    jwt.verify(token, process.env.APP_KEY, (err, decoded) => {
        if(err) {
            return res.status(401).send({
                message: "Unauthorized!"
            })
        }
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    });
};
export const isAdmin = (req, res, next) => {
    // Itt a req.userRole-t nézzük, amit a verifyToken állított be
    if (req.userRole && req.userRole === 'admin') {
        next();
    } else {
        return res.status(403).send({
            message: "Require Admin Role!"
        });
    }
};


export default verifyToken