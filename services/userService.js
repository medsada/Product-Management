import UserModel from "../models/userModel.js";

class UserService {
  Model;
  constructor(Model) {
    this.Model = Model;
  }

  async checkByEmail(email) {
    const user = await this.Model.findOne({
      email: email,
    });
    return user;
  }

  async createNewUser(email, password) {
    const user = await this.Model.create({
      email,
      password,
      role: "guest",
    });
    return user;
  }
}

export default new UserService(UserModel);
