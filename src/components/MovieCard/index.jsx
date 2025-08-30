import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../../Context";

const MovieCard = ({ el }) => {
  const { dark, setDark } = useContext(MovieContext);
  return (
    <div
      className="popular--card"
      key={el.id}
      style={{ background: dark ? "#032541" : "rgb(23, 21, 18)" ,
        color: dark ? "black" : "white"
      }}
    >
      <Link to={`/movieDetails/${el.id}`}>
        <img
          src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${el.poster_path}`}
          alt="img"
        />
      </Link>
      <h2>{el.title}</h2>
      <h3>{el.release_date}</h3>
      <button>...</button>
      <h4>{Math.round(el.vote_average * 10)}%</h4>
    </div>
  );
};

export default MovieCard;
