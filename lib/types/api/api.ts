export type Header = {
  headers: Record<string, string>;
  credentials: RequestCredentials | undefined;
};

export enum RequestMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}

export type RequestOptions<T extends Record<string, unknown>> = {
  path: string;
  apiScope?: "admin" | "root";
  method?: RequestMethod;
  customHeaders?: Record<string, string>;
  unwrapResponse?: boolean;
  body?: T | FormData;
  query?: Record<string, string>;
};
