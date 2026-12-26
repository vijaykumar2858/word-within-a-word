export const errorHandling = (err, req, res, next) => {
  console.error(err);

  // Handle application errors
  if (
    Number.isInteger(err.statusCode) &&
    err.statusCode >= 400 &&
    err.statusCode <= 599
  ) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Handle unexpected errors
  return res
    .status(500)
    .json({ success: false, message: "Internal Server Error" });
};
