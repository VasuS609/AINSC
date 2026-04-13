//catches any error occuring throughout the codebase to a clean format of JSON, without this either crase or html error page
export const errorHandler = (err, req, res, next) => {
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
        error: { code: "UNKNOWN_ERROR", message: "Something went Wrong" }
    });
};
//# sourceMappingURL=error.js.map