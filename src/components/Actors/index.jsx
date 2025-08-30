import axios from "axios";
import React, { useEffect, useState } from "react";
import { api_key } from "../../API";
import userImg from "../../assets/images/user.png";
import { Link } from "react-router-dom";

const Actors = ({ kinoId }) => {
  const [actors, setActors] = useState([]);
  async function getActors(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${kinoId}/credits?api_key=${key}&language=en-US`
    );
    let { cast } = res.data;
    setActors(cast);
  }

  useEffect(() => {
    getActors(api_key);
  }, []);

  console.log(actors);

  return (
    <div id="actors">
      <div className="container">
        <div className="actors">
          {actors.map((el) => (
            <div className="actors--card" key={el.id}>
              {el.profile_path ? (
                <Link to={`/MovieDetails/actorDetails/${el.id}`}>
                  <img
                    src={`https://media.themoviedb.org/t/p/w276_and_h350_face/${el.profile_path}`}
                    alt=""
                  />
                </Link>
              ) : (
                <img src={userImg} alt="user" width={350} />
              )}
              <h2>{el.name}</h2>
              <h3>{el.character}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Actors;
