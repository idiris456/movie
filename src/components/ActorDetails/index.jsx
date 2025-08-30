import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { api_key } from "../../API";
import { useParams } from "react-router-dom";
import ActorMovies from "../ActorMovies";

const ActorDetails = () => {
  const [actors, setActors] = useState({});
  const [bio, setBio] = useState(false);
  let { actorId } = useParams();
  console.log(actorId, "id");
  async function getActorDetails(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/person/${actorId}?api_key=${key}&language=en-US`
    );
    let { data } = res;
    setActors(data);
    console.log(res);
  }
  useEffect(() => {
    getActorDetails(api_key);
  }, []);
  return (
    <div id="actorDetails">
      <div className="container">
        <div className="actorDetails">
          <div className="actorDetails--Photo">
            <img
              src={`https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${actors.profile_path}.jpg`}
              alt="Photo"
              width={300}
            />
          </div>
          <div className="actorDetails--biography">
            <h1>{actors.name}</h1>
            <h2>Биография</h2>
            <p>
              {actors.biography?.slice(0, bio ? actors.biography.length : 500)}
              <span onClick={() => setBio(!bio)}>
                {bio ? "Скрыть" : "Читать ещё"}
              </span>
            </p>
            <h3>{actors.place_of_birth}</h3>
            <h4>Известность за</h4>
            <ActorMovies actorMovieId={actorId} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActorDetails;
