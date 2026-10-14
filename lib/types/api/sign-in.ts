export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponseData = {
  accessToken: string;
  refreshToken: string;
};
