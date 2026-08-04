// import { AppError } from "../errors/AppError.js";

// export function handleerror(err, req, res, next) {
//     console.error(err);   // <-- Add this

//     if (err instanceof AppError) {
//         return res.status(err.statuscode).json({
//             success: false,
//             message: err.message
//         });
//     }

//     return res.status(500).json({
//         success: false,
//         message: err.message,
//     });
export function handleerror(err, req, res, next) {
    console.error("ERROR:", err);
    console.error(err.stack);

    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
    });
}