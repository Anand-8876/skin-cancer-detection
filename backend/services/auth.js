const jwt = require("jsonwebtoken");
// Signing key for login tokens. Set JWT_SECRET in production; the fallback is for local development only.
const SECRET_KEY = process.env.JWT_SECRET || "dev-only-secret-change-me";
if (!process.env.JWT_SECRET) {
    console.warn("JWT_SECRET is not set: using an insecure development key.");
}


function generateJwtToken(user) {
    try {
        return jwt.sign({
            _id: user._id
        }, SECRET_KEY, {expiresIn: "7d"});
    } catch(error) {
        return undefined;
    }
}

function verifyJwtToken(token) {
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        return decoded._id;
    } catch (err) {
        return null;
    }
}

module.exports = {
    generateJwtToken,
    verifyJwtToken
}