const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

    const authHeader = req.headers.authorization;
    console.log(authHeader);
    if (!authHeader) {
        return res.status(401).json({
            message: "Bạn chưa đăng nhập"
        });
    }
    
    const token = authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(
            token,
            "abc123"
        );
        console.log(decoded);
        

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(403).json({
            message: "Token không hợp lệ"
        });

    }

    
};