import React, { useEffect, useState } from "react";
import { api_key } from "../../../API";
import axios from "axios";
const Video = ({ videoId }) => {
  const [movie, setMovie] = useState([]);
  const [countMovie, setCountMovie] = useState(4);
  async function getVideo(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${videoId}/videos?api_key=${key}&language=en-US`
    );
    let { data } = res;
    setMovie(data.results);
  }
  useEffect(() => {
    getVideo(api_key);
  }, []);
  console.log(movie, "movie");
  return (
    <div id="video">
      <div className="container">
        <div className="video">
          {movie.slice(0, countMovie).map((el, idx) => (
            <iframe
              src={`https://www.youtube.com/embed/${el.key}`}
              key={idx}
              width={300}
              height={200}
            ></iframe>
          ))}
          <div className="button-container">
            <button
              onClick={() =>
                setCountMovie(countMovie < movie.length ? countMovie + 4 : 4)
              }
            >
              {countMovie < movie.length ? "Add" : "Close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Video;
