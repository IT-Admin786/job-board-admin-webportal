interface ApiResponse<T = undefined> {
  success: boolean;
  message: string | string[];
  data?: T;
}

interface ApiPaginationResponse<T = undefined> extends ApiResponse<T> {
  total?: number;
}
