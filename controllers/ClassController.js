const Class = require("../models/Class");

// =================== CREATE (Thêm) ===================
exports.store = async (req, res) => {
    const newClass = await Class.create(req.body);

    res.json({
        message: "Thêm lớp thành công",
        class: newClass,
    });
};

// =================== READ ALL (Lấy tất cả) ===================
exports.index = async (req, res) => {
    const classes = await Class.find();

    res.json(classes);
};

// =================== READ ONE (Lấy 1) ===================
exports.show = async (req, res) => {
    const oneClass = await Class.findById(req.params.id);

    res.json(oneClass);
};

// =================== UPDATE (Cập nhật) ===================
exports.update = async (req, res) => {
    const updatedClass = await Class.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updatedClass);
};

// =================== DELETE (Xóa) ===================
exports.destroy = async (req, res) => {
    const deletedClass = await Class.findByIdAndDelete(req.params.id);

    res.json(deletedClass);
};

