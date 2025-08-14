import jwt from "jsonwebtoken";
import customError from "../util/customError.js";

const jwt_key_owner = process.env.JWT_AUTH_SECRET_OWNER || "";
const jwt_key_guest = process.env.JWT_AUTH_SECRET_GUEST || "";

const { verify } = jwt;
const getAuthorizationToken = (authorization) => {
  if (!authorization || !authorization.split(" ")[1]) {
    return "undefined";
  }
  return authorization.split(" ")[1];
};

const jwtMiddlewareOwner = async (req, res, next) => {
  const { authorization } = req.headers;
  const token = getAuthorizationToken(authorization || "");
  try {
    //console.log("");
    const payload = verify(token, jwt_key_owner);
    res.locals.user = payload;
  } catch (e) {
    const err = new customError(401, "Login is required");
    next(err);
  }
  next();
};

const jwtMiddlewareGuest = async (req, res, next) => {
  const { authorization } = req.headers;
  const token = getAuthorizationToken(authorization || "");
  try {
    const payload = verify(token, jwt_key_guest);
    res.locals.user = payload;
  } catch (e) {
    const err = new customError(401, "Login is required");
    next(err);
  }
  next();
};

export { jwtMiddlewareOwner, jwtMiddlewareGuest };
