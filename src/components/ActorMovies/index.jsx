import axios from "axios";
import React, { useEffect, useState } from "react";
import { api_key } from "../../API";

const ActorMovies = ({ actorMovieId }) => {
  const [actorsMovie, setActorsMovie] = useState([]);
  console.log(actorMovieId, "id");

  async function getActorMovies(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/person/${actorMovieId}/movie_credits?api_key=${key}&language=en-US`
    );
    let { data } = res;
    setActorsMovie(data.cast);
    console.log(data.cast);
  }

  useEffect(() => {
    getActorMovies(api_key);
  }, []);
  return (
    <div id="actorMovies">
      <div className="actorMovie">
        {actorsMovie.map((el) => (
         <div className="actorMovie--img">
           <img
            src={`https://media.themoviedb.org/t/p/w300_and_h450_bestv2/${el.poster_path}.jpg `}
            alt="img"
            width={200}
          />
         </div>
        ))}
      </div>
    </div>
  );
};

export default ActorMovies;
