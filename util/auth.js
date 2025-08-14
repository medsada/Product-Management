import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const jwt_key_guest = process.env.JWT_AUTH_SECRET_GUEST || "";
const saltRounds = process.env.SALT_ROUNDS;

const { sign } = jwt;
const signerUser = (payload) => {
  return sign(payload, jwt_key_guest);
};

const comparePassword = async (loggedPassword, hashedPassword) => {
  return await bcrypt.compare(loggedPassword, hashedPassword);
};

const hashPassword = async (password) => {
  return await bcrypt.hash(password, parseInt(saltRounds));
};

export { signerUser, comparePassword, hashPassword };
