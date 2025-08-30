import React, { useContext } from "react";
import { MovieContext } from "../../Context";
import { Link } from "react-router-dom";
const Favorite = () => {
  const { favorite, setFavorite } = useContext(MovieContext);
  function deleteFavorite(item) {
    let res = favorite.filter((el, idx) => {
      return el.id !== item && idx === idx;
    });
    setFavorite(res);
    localStorage.setItem("favorite", JSON.stringify(res));
  }
  return (
    <div id="favorite">
      <div className="container">
        <div className="favorite">
          {favorite.map((el) => (
            <div className="favorite--card">
              <Link to={`/movieDetails/${el.id}`}>
                <img
                  src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${el.poster_path}`}
                  alt="img"
                />
              </Link>
              <h2>{el.title}</h2>
              <h3>{el.release_date}</h3>
              <button onClick={() => deleteFavorite(el.id)}>Delete</button>
              <h4>{Math.round(el.vote_average * 10)}%</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
