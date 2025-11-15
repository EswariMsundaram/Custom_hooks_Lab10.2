import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function DebounceSearchDemo() {
  const [input, setInput] = useState(""); // current typed input
  const [results, setResults] = useState<string[]>([]); //search results
  const debouncedValue = useDebounce(input, 500); // debounced input

  // Simulate search whenever debouncedValue changes
  useEffect(() => {
    if (!debouncedValue) {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        );
        const data = await response.json();
        // Filter results based on debounced input
        const filtered = data
          .filter((item: any) =>
            item.title.toLowerCase().includes(debouncedValue.toLowerCase())
          )
          .map((item: any) => item.title);

        setResults(filtered);
      } catch (error) {
        console.error(error);
      }
    };
    fetchResults();
  }, [debouncedValue]);

  return (
    <div>
      <h2>Debounce Search Demo</h2>
      <input
        type="text"
        placeholder="Type to search..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <p>
        <strong>Current Input:</strong> {input}
      </p>
      <p>
        <strong>Debounced Value:</strong> {debouncedValue}
      </p>
      <h3>Search Results</h3>
      <ul>
        {results.length > 0 ? (
          results.map((title, index) => <li key={index}> {title} </li>)
        ) : (
          <li>No Results</li>
        )}
      </ul>
    </div>
  );
}
