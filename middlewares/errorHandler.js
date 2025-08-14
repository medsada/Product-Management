const errorHandler = (err, req, res, next) => {
  if (!err.status || err.status == 500) {
    err.status = 500;
    console.log(err);
    if (!res.headersSent)
      res
        .status(err.status)
        .json({ succes: false, error: "INTERNAL_SERVER_ERROR" });
    return next(err);
  }
  if (!res.headersSent)
    res.status(err.status).json({ succes: false, error: err.message });
};

export default errorHandler;
