import UserService from "../services/userService.js";
import { signerUser, comparePassword, hashPassword } from "../util/auth.js";
import customError from "../util/customError.js";

const userRegister = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const oldUser = await UserService.checkByEmail(email);
    if (oldUser) {
      throw new customError(400, "user already exist with this email");
    }

    const hashedPassword = await hashPassword(password);
    const user = await UserService.createNewUser(email, hashedPassword);
    if (!user) {
      throw new Error(500, "failed to create new user in db");
    }

    res.json({
      success: true,
      response: { message: "you have successfully registered, please login" },
    });
  } catch (e) {
    next(e);
  }
};

const userLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await UserService.checkByEmail(email);
    if (!user) {
      throw new customError(400, "user doesn't exist with this email");
    }

    let ok = await comparePassword(password, user.password);
    if (!ok) {
      throw new customError(400, "wrong password");
    }

    let jwt = signerUser({ id: user._id, role: user.role });
    res.json({
      success: true,
      response: { id: user._id, jwt, message: "you have successfully logged" },
    });
  } catch (e) {
    next(e);
  }
};

export { userRegister, userLogin };
