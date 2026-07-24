const User = require("../models/User");
const bcrypt = require("bcrypt");



// =================== CREATE (Thêm) ===================
exports.store = async (req, res) => {
    try {
        // Mã hóa mật khẩu
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        // Nếu năm nay chưa đến ngày sinh thì trừ đi 1 tuổi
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
        // Lưu user vào MongoDB
        const user = await User.create({
            name: req.body.name,
            userName: req.body.userName,
            email: req.body.email,
            password: hashedPassword,
            dateOfBirth: req.body.dateOfBirth,
            age:age,

        });

        res.json({
            message: "Thêm user thành công",
            user,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// =================== READ ALL (Lấy tất cả) ===================
exports.index = async (req, res) => {
    const users = await User.find();

    res.json(users);
};

// =================== READ ONE (Lấy 1) ===================
exports.show = async (req, res) => {
    const user = await User.findById(req.params.id);

    res.json(user);
};

// =================== UPDATE (Cập nhật) ===================
exports.update = async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(user);
};

// =================== DELETE (Xóa) ===================
exports.destroy = async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);

    res.json(user);
};