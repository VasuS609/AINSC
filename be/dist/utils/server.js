export function ok(res, data, message = "Success", status = 200) {
    return res.status(status).json({
        success: true,
        data,
        message,
        status,
    });
}
export function fail(res, status, message, code) {
    return res.status(status).json({
        success: false,
        error: { code: code ?? "ERROR", message },
    });
}
//# sourceMappingURL=server.js.map