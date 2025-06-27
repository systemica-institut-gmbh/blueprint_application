import app from "../../index";
import request from "supertest";
import { login } from "./login";
import { AnonUser } from "@blueprint/shared/models/anonUser/anonUserModel";

export const user = async (request: request.SuperTestStatic) => {
  const token = (await login(request))?.data?.token;
  const response = await request(app)
    .get("/api/user/get-users-and-anonusers")
    .set("x-access-token", token);

  return response.body?.data?.[0] as { _id: string; email: string };
};

export const anonUser = async () => {
  const anonUser = await AnonUser.findOne();
  return anonUser;
};
