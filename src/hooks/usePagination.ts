import { useState, useMemo } from "react";

export function usePagination(totalItems: number, itemsPerPage: number = 10, initialPage: number = 1) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const totalPages = useMemo(() => {
    return Math.ceil(totalItems / itemsPerPage);
  }, [totalItems, itemsPerPage]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage - 1, totalItems - 1);
  const itemsOnCurrentPage = endIndex - startIndex + 1;

  const setPage = (page: number) => {
    const safePage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(safePage);
  };


  return {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,

    setPage,
    nextPage : () => setPage(currentPage + 1),
  prevPage : () => setPage(currentPage - 1),

    canNextPage : currentPage < totalPages,
   canPrevPage :currentPage > 1,
  };
}