module.exports = (req, res, next) => {
    const birthDate = new Date(req.body.dateOfBirth);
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
            message: "Tuổi phải từ 18 trở lên",
        });
    }

    // Lưu tuổi để controller dùng
    req.age = age;

    next();
};