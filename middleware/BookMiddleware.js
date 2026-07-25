module.exports = (req, res, next) => {

    
    const { title,author,price,id } = req.body;

    
    // Kiểm tra id
        if (!userId) {
        return res.status(400).json({
            message: "Id không được để trống"
        });
    }
    // Kiểm tra tiêu đề
    if (!title) {
        return res.status(400).json({
            message: "Tiêu đề không được để trống"
        });
    }

    // Kiểm tra tác giả
    if (!author) {
        return res.status(400).json({
            message: "tác giả không được để trống"
        });
    }

    // Kiểm tra giá
    if (!price) {
        return res.status(400).json({
            message: "Giá không được để trống"
        });
    }




    return next();
};