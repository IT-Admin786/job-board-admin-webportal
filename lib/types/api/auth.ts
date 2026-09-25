export type AuthUser = {
  staffId: string;
  firstName: string;
  lastName: string;
  email: string;
  profileUrl: string;
  role: string;
};

export type VerifyAdminResponseData = {
  authorized: boolean;
  user: AuthUser;
};
