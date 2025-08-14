import customError from "../util/customError.js";
import { AccessControl } from "accesscontrol";

const ac = new AccessControl();
// this configuration should in other file when the the project growth and will have more roles management
ac.grant("guest");
ac.grant("owner")
  .createOwn("product")
  .deleteOwn("product")
  .readOwn("product")
  .updateOwn("product");

function checkAccess(actionResource) {
  return function check(req, res, next) {
    if (!res.locals.user || !res.locals.user.role)
      throw new customError(400, "You have no role");
    const [action, resource] = actionResource.split(".");
    let permission = ac.can(res.locals.user.role)[action](resource);
    if (!permission.granted)
      throw new customError(403, "You are not authorized to this resource");
    next();
  };
}

export default checkAccess;
