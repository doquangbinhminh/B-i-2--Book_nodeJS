const Lend = require("../models/Lend");

// =================== CREATE (Thêm) ===================
exports.store = async (req, res) => {
    const lend = await Lend.create(req.body);

    res.json({
        message: "Thêm phiếu mượn thành công",
        lend,
    });
};

// =================== READ ALL (Lấy tất cả) ===================
exports.index = async (req, res) => {
    const lends = await Lend.find();

    res.json(lends);
};

// =================== READ ONE (Lấy 1) ===================
exports.show = async (req, res) => {
    const lend = await Lend.findById(req.params.id);

    res.json(lend);
};

// =================== UPDATE (Cập nhật) ===================
exports.update = async (req, res) => {
    const lend = await Lend.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(lend);
};

// =================== DELETE (Xóa) ===================
exports.destroy = async (req, res) => {
    const lend = await Lend.findByIdAndDelete(req.params.id);

    res.json(lend);
};