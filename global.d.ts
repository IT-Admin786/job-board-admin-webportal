interface ApiResponse<T = undefined> {
  success: boolean;
  message: string | string[];
  data?: T;
}
