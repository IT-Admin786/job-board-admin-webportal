"use client";

import { Fragment } from "react/jsx-runtime";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

import { getSchoolsClient } from "@/lib/api/district-and-school";
import { ApiSchool } from "@/lib/schemas/district-and-school";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";

export default function Page() {
  const {
    data: response,
    onScroll,
    isLoading,
    hasNextPage,
  } = useInfiniteScroll<ApiSchool>({
    queryKey: ["temp-infinite-list"],
    fetchFunction: async (query) => {
      const response = await getSchoolsClient(query);
      return response.data ?? [];
    },
    fetchFunctionQueryParams: {
      limit: "20",
    },
  });
  return (
    <Card className="overflow-y-auto w-sm mx-auto my-16">
      <CardHeader>
        <CardTitle>Schools</CardTitle>
      </CardHeader>
      <CardContent
        className="max-h-100 overflow-y-auto scrollbar-thin"
        onScroll={onScroll}
      >
        {isLoading ? (
          <div className="w-full flex justify-center p-2">
            <Spinner className="size-10" />
          </div>
        ) : (
          response?.pages?.map((schools, i) => {
            return (
              <Fragment key={i}>
                {schools.map((school) => {
                  return <div key={school.schoolId}>{school.name}</div>;
                })}
              </Fragment>
            );
          })
        )}
        {!isLoading && hasNextPage && (
          <div className="p-2 mx-auto flex justify-center">
            <Spinner className="size-10" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
