import { z } from "zod";
export const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        const messages = result.error.issues.map((e) => ({
            field: e.path.join("."),
            message: e.message,
        }));
        return res.status(400).json({
            success: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Invalid request data",
                fields: messages,
            },
        });
    }
    req.body = result.data;
    next();
};
//# sourceMappingURL=validate.js.map