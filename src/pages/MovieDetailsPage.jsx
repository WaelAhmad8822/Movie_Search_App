import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/Movie.css"; 

const MovieDetailsPage = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`http://www.omdbapi.com/?i=${imdbID}&apikey=62a5c755`)
      .then((response) => response.json())
      .then((data) => {
        if (data.Response === "True") {
          setMovie(data);
          setError("");
        } else {
          setError("Movie not found.");
        }
      })
      .catch(() => setError("Error fetching movie details."))
      .finally(() => setLoading(false));
  }, [imdbID]);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      {movie && (
        <div className="details-card">
          <img
            src={
              movie.Poster 
            }
            alt={movie.Title}
            className="details-poster"
          />
          <div className="details-info">
            <h1 className="details-title">
              {movie.Title} ({movie.Year})
            </h1>
            <p className="details-genre">
              {movie.Genre} | {movie.Runtime}
            </p>
            <p className="details-plot">{movie.Plot}</p>
            <p className="details-meta">
              <strong>Director:</strong> {movie.Director}
            </p>
            <p className="details-meta">
              <strong>Actors:</strong> {movie.Actors}
            </p>
            <p className="details-meta">
              <strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailsPage;
