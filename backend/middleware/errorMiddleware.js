export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
    data: null,
  });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const isClientError = err.status >= 400 && err.status < 500;

  if (!isClientError) {
    console.error(err);
  }

  res.status(isClientError ? err.status : 500).json({
    success: false,
    message: isClientError ? "Invalid request." : "Something went wrong.",
    data: null,
  });
};