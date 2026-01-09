import { useEffect, useState } from "react";
import { getBooks } from "../services/api";
import BookCard from "../components/BookCard";
import FilterBar from "../components/FilterBar";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBooks(true);
    // eslint-disable-next-line
  }, []);

  const loadBooks = async (reset = false) => {
    if (loading) return;

    setLoading(true);
    const startIndex = reset ? 0 : page * 12;

    const data = await getBooks(query, startIndex);

    setBooks((prev) =>
      reset ? data.items || [] : [...prev, ...(data.items || [])]
    );

    setPage(reset ? 1 : page + 1);
    setLoading(false);
  };

  const handleSearch = (q) => {
    setQuery(q);
    setPage(0);
    loadBooks(true);
  };

  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 100
    ) {
      loadBooks();
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  return (
    <div className="container">
      <FilterBar onSearch={handleSearch} />

      <div className="grid">
        {books.map((book, index) => (
          <BookCard key={book.id + index} book={book} />
        ))}
      </div>

      {loading && <p className="loading">Memuat buku...</p>}
    </div>
  );
};

export default Home;
