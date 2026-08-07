const User = require("../models/User");
const bcrypt = require("bcrypt");
const { json } = require("express");
// JWT-java web token
// jwt.sign(payload, secretKey, options)
// payload   : Dữ liệu muốn lưu trong token (id, email, role,...)
// secretKey : Khóa bí mật dùng để ký và xác thực token
// options   : Các tùy chọn của token (thời gian hết hạn, thuật toán,...)



const jwt = require("jsonwebtoken");



// =================== CREATE (Thêm) ===================
exports.store = async (req, res) => {
    try {
        // Mã hóa mật khẩu  

        // bcrypt.hash(password, saltRounds)

        // password   : Mật khẩu gốc.
        // saltRounds : Độ phức tạp khi mã hóa (thường dùng 10).
        // Trả về mật khẩu đã được hash.
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        
        // Lưu user vào MongoDB
        const user = await User.create({
            name: req.body.name,
            userName: req.body.userName,
            email: req.body.email,
            password: hashedPassword,
            dateOfBirth: req.body.dateOfBirth,
             role: req.body.role || "user"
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



exports.login = async (req, res) => {

    // ==================== BƯỚC 1 ====================
    // Tìm user trong MongoDB theo email người dùng nhập
    const user = await User.findOne({
        email: req.body.email,
    });

    // Nếu không tìm thấy email thì dừng chương trình
    if (!user) {
        return res.status(404).json({
            message: "Email không tồn tại",
        });
    }

    // ==================== BƯỚC 2 ====================
    // So sánh mật khẩu người dùng nhập
    // với mật khẩu đã được mã hóa trong database


    // bcrypt.compare(password, hashedPassword)

    // password       : Mật khẩu người dùng nhập.
    // hashedPassword : Mật khẩu đã hash trong database.
    // Trả về:
    // true  -> Mật khẩu đúng.
    // false -> Mật khẩu sai.
    const isMatch = await bcrypt.compare(
        req.body.password, // Mật khẩu người dùng vừa nhập
        user.password      // Mật khẩu đã hash trong MongoDB
    );

    // Nếu mật khẩu không đúng thì trả về lỗi
    if (!isMatch) {
        return res.status(400).json({
            message: "Sai mật khẩu",
        });
    }


  const accessToken = jwt.sign(
    {
        id: user._id,
        email: user.email,
        role: user.role
    },
    "abc123",
    {
        expiresIn: "15m"
    }
);

    const refreshToken = jwt.sign(
    {
        id: user._id
    },
    "refresh123",
    {
        expiresIn: "7d"
    }

);
    user.refreshToken = refreshToken;
    await user.save();
    // ==================== BƯỚC 3 ====================
    // Nếu email và mật khẩu đều đúng
    // => Đăng nhập thành công
    res.json({
    message: "Đăng nhập thành công",
    accessToken,
    refreshToken
});
    // (Dòng này chỉ dùng để test)
    // Không chạy được vì phía trên đã res.json() rồi
    // Muốn trả về user thì phải gộp chung vào res.json() ở trên
};


exports.refreshToken = (req, res) => {

    const { refreshToken } = req.body;

    try {

        const decoded = jwt.verify(
            refreshToken,
            "refresh123"
        );

        console.log(decoded);

        res.json({
            message: "Refresh Token hợp lệ"
        });

    } catch (error) {

        res.status(401).json({
            message: "Refresh Token không hợp lệ"
        });

    }

};

exports.logout = async (req, res) => {

    const user = await User.findById(req.user.id);

    user.refreshToken = null;

    await user.save();

    res.json({
        message: "Logout thành công"
    });

};