import  { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import "../styles/app.css"; 

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = (movieName) => {
    setLoading(true);
    setError("");
    fetch(`http://www.omdbapi.com/?s=${movieName}&apikey=62a5c755`)
      .then((response) => response.json())
      .then((data) => {
        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError("No movies found.");
        }
      })
      .catch(() => setError("Error fetching data."))
      .finally(() => setLoading(false));
  };

  return (
    <div className="page">
      <h1 className="h1">Movie Search</h1>
      <SearchBar onSearch={handleSearch} />

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      <MovieList movies={movies} />
    </div>
  );
};

export default HomePage;
