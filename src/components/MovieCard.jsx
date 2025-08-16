import { Link } from "react-router-dom"; 
const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      <img
        src={
          movie.Poster 
        }
        alt={movie.Title}
        className="movie-poster"
      />
      <div className="body">
        <h2 className="movie-title">{movie.Title}</h2>
        <p className="movie-meta">{movie.Year}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
