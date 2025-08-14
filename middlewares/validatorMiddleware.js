function validatorMiddleware(validator) {
  return async (req, res, next) => {
    // console.log(req.query);
    try {
      const keys = Object.keys(validator);
      for (let i = 0; i < keys.length; i++) {
        if (keys[i] == "query") {
          if (req[keys[i]].query)
            req[keys[i]].query = JSON.parse(req[keys[i]].query);
        }
        req[keys[i]] = await validator[keys[i]].validateAsync(req[keys[i]]);
      }
      next();
    } catch (e) {
      next(e);
    }
  };
}

export default validatorMiddleware;
