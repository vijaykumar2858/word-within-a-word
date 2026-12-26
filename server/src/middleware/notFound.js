// Catch-all handler for undefined endpoints (MUST be after all routes)
export const routeNotFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
};
