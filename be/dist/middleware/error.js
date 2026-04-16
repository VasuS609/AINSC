export const errorHandler = (err, req, res, next) => {
    void req;
    void next;
    console.error(err);
    if (err instanceof Error) {
        return res.status(500).json({
            success: false,
            error: {
                code: "INTERNAL_ERROR",
                message: err.message,
            },
        });
    }
    return res.status(500).json({
        success: false,
        error: { code: "UNKNOWN_ERROR", message: "Something went wrong" },
    });
};
//# sourceMappingURL=error.js.map