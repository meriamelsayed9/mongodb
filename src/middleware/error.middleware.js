export const globalErrorHandling = (error, req, res, next) => {
    console.error(error);

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    return res.status(500).json({
        message: error.message || "Internal server error"
    });
};