import { ZodError } from "zod";

import { CityData, cityDataSchema } from "@/lib/schemas/master-management/city";
import serverApi from "@/lib/utils/api/server-requests";

type GetCitiesParams = {
  search?: string;
};

export async function getCities({
  search,
}: GetCitiesParams): Promise<ApiResponse<CityData>> {
  try {
    const response = await serverApi({
      path: "/cities",
      query: { search: search ?? "" },
    });
    return {
      ...response,
      data: response.data ? cityDataSchema.parse(response.data) : [],
    };
  } catch (error) {
    // Check if the error came from Zod schema validation
    if (error instanceof ZodError) {
      // Concatenate issues into a readable string (e.g., "name: Required; code: Too short")
      const formattedErrorMessage = error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");

      return {
        success: false,
        message: `Validation failed: ${formattedErrorMessage}`,
        data: [],
      };
    }
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
