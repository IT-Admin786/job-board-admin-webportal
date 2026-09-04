interface ApiResponse<T = undefined> {
  success: boolean;
  message: string | string[];
  data?: T;
}

interface ApiPaginationResponse<T = undefined> extends ApiResponse<T> {
  total?: number;
}

type BaseApiQueryParams = {
  limit?: string;
  page?: string;
  search?: string;
  status?: string;
};
