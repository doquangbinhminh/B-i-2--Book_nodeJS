
const express = require("express");
const router = express.Router();

const userController = require("../controllers/UserController");
const userMiddleware = require("../middleware/userMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Thêm user
router.post("/", userMiddleware, userController.store);




// Lấy tất cả user
router.get("/",authMiddleware, userController.index);


router.get(
    "/profile",
    authMiddleware,
    (req, res) => {
        res.json({
            message: "Đăng nhập hợp lệ",
            user: req.user
        });
    }
);
// Lấy 1 user

router.get("/:id",authMiddleware, userController.show);

// Sửa user
router.put("/:id",authMiddleware, userController.update);

// Xóa user

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    userController.destroy
);
// tạo login JWT
router.post("/login", userController.login);
router.post("/refresh", userController.refreshToken);
router.post("/logout", authMiddleware, userController.logout);

module.exports = router;