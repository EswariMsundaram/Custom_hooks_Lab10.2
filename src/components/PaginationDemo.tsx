import { useEffect, useState } from "react";
import { usePagination } from "../hooks/usePagination";

export default function PaginationDemo() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos");
        const result = await res.json();
        setData(result);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);

  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    canNextPage,
    canPrevPage,
    nextPage,
    prevPage,
    setPage,
  } = usePagination(data.length, 10);

  const currentPosts = data.slice(startIndex, endIndex + 1);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Custom Hooks - Pagination</h1>

      <ul>
        {currentPosts.map((post) => (
          <li key={post.id}>
            {post.id} - {post.title}
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button onClick={() => setPage(1)}>First</button>

        <button disabled={!canPrevPage} onClick={prevPage}>
          Previous
        </button>

        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index + 1}
            className={currentPage === index + 1 ? "active" : ""}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button disabled={!canNextPage} onClick={nextPage}>
          Next
        </button>

        <button onClick={() => setPage(totalPages)}>Last</button>
      </div>

      <p>
        Showing items {startIndex + 1} - {endIndex + 1}
      </p>
    </div>
  );
}