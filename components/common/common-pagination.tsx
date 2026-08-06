"use client";

import { useRouter, useSearchParams } from "next/navigation";

import {
  Pagination,
  PaginationContent,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { DEFAULT_PAGE_LIMIT, PAGE_LIMIT_OPTIONS } from "@/lib/constants";
import { CommonPaginationProps } from "@/lib/types";
import { getPaginationRange } from "@/lib/utils";

export function CommonPagination({
  total,
  page,
  limit,
  pageSizeOptions = PAGE_LIMIT_OPTIONS,
  disabled,
}: CommonPaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const pageSize = Number(limit) || DEFAULT_PAGE_LIMIT;
  const currentPage = Number(page) || 1;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const range = getPaginationRange(currentPage, totalPages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  function navigate(nextPage: number, nextLimit: number) {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(nextPage));
    params.set("limit", String(nextLimit));

    router.replace(`?${params.toString()}`);
  }

  function handlePageChange(nextPage: number) {
    return (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();

      if (
        disabled ||
        nextPage === currentPage ||
        nextPage < 1 ||
        nextPage > totalPages
      )
        return;

      navigate(nextPage, pageSize);
    };
  }

  function handlePageSizeChange(value: string) {
    navigate(1, Number(value));
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Select
          value={String(pageSize)}
          onValueChange={handlePageSizeChange}
          disabled={disabled}
        >
          <SelectTrigger size="sm" aria-label="Rows per page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {pageSizeOptions.map((option) => (
              <SelectItem key={option} value={String(option)}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">Rows per page</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">
          Page {currentPage} of {totalPages}
        </span>

        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationFirst
                href="#"
                text=""
                aria-disabled={disabled || isFirstPage}
                tabIndex={disabled || isFirstPage ? -1 : undefined}
                className={
                  disabled || isFirstPage
                    ? "pointer-events-none opacity-50"
                    : undefined
                }
                onClick={handlePageChange(1)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                text=""
                aria-disabled={disabled || isFirstPage}
                tabIndex={disabled || isFirstPage ? -1 : undefined}
                className={
                  disabled || isFirstPage
                    ? "pointer-events-none opacity-50"
                    : undefined
                }
                onClick={handlePageChange(currentPage - 1)}
              />
            </PaginationItem>

            {range.map((rangePage) => (
              <PaginationItem key={rangePage}>
                <PaginationLink
                  href="#"
                  isActive={rangePage === currentPage}
                  aria-disabled={disabled}
                  onClick={handlePageChange(rangePage)}
                >
                  {rangePage}
                </PaginationLink>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                href="#"
                text=""
                aria-disabled={disabled || isLastPage}
                tabIndex={disabled || isLastPage ? -1 : undefined}
                className={
                  disabled || isLastPage
                    ? "pointer-events-none opacity-50"
                    : undefined
                }
                onClick={handlePageChange(currentPage + 1)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast
                href="#"
                text=""
                aria-disabled={disabled || isLastPage}
                tabIndex={disabled || isLastPage ? -1 : undefined}
                className={
                  disabled || isLastPage
                    ? "pointer-events-none opacity-50"
                    : undefined
                }
                onClick={handlePageChange(totalPages)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
