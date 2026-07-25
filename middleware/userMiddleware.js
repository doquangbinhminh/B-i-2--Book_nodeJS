module.exports = (req, res, next) => {
    const { name, userName, email, password, dateOfBirth,id} = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       // Kiểm tra id
        if (!userId) {
        return res.status(400).json({
            message: "Id không được để trống"
        });
    }
    // Kiểm tra tên
    if (!name) {
        return res.status(400).json({
            message: "Tên không được để trống"
        });
    }

    // Kiểm tra username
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

    // Tính tuổi
    const birthDate = new Date(dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    if (age < 18) {
        return res.status(403).json({
            message: "Tuổi phải từ 18 trở lên"
        });
    }

    return next();
};