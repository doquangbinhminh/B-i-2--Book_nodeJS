

module.exports = (req, res, next) => {
      const age = Number(req.query.age);

    if (age >= 18) {
        next();
    } else {
        res.status(403).json({
            message: "Tuổi phải lớn hơn"
        });
    }

    const { name, userName, email, password, dateOfBirth } = req.body;

    // Kiểm tra name
    if (!name) {
        return res.status(400).json({
            message: "Tên không được để trống"
        });
    }

    // Kiểm tra userName
    if (!userName) {
        return res.status(400).json({
            message: "UserName không được để trống"
        });
    }

    // Kiểm tra email
    if (!email) {
        return res.status(400).json({
            message: "Email không được để trống"
        });
    }

    // Kiểm tra định dạng email
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            message: "Email không đúng định dạng"
        });
    }

    // Kiểm tra password
    if (!password) {
        return res.status(400).json({
            message: "Password không được để trống"
        });
    }

    if (password.length < 6) {
        return res.status(400).json({
            message: "Password phải có ít nhất 6 ký tự"
        });
    }

    // Kiểm tra ngày sinh
    if (!dateOfBirth) {
        return res.status(400).json({
            message: "Ngày sinh không được để trống"
        });
    }

    next();
};