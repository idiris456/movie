import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import axios from "axios";
import { useParams } from "react-router-dom";
import { IoMdHeart } from "react-icons/io";
import { BiSolidSpreadsheet } from "react-icons/bi";
import { FaBookmark } from "react-icons/fa";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import Actors from "../Actors";
import { MovieContext } from "../../Context";
import Video from './../TopRated/Video/index';

const MovieDetails = () => {
  const [datails, setDatails] = useState({});
  const { favorite, setFavorite } = useContext(MovieContext);
  const { movieId } = useParams();
  const getColor = (percentage) => {
    if (percentage >= 70) return "#21d07a";
    if (percentage >= 40) return "#d2d531";
    return "#db2360";
  };
  function addToFavorite(item) {
    let getLocal = JSON.parse(localStorage.getItem("favorite")) || [];
    let res = [...getLocal, item];
    localStorage.setItem("favorite", JSON.stringify(res));
    setFavorite(res);
    console.log(favorite);
  }
  async function getMovieDetails(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${key}&language=en-US&page=7`
    );
    let { data } = res;
    setDatails(data);
  }
  useEffect(() => {
    window.scroll(0, 0);
    getMovieDetails(api_key);
  }, []);

  return (
    <>
      <div
        id="movieDatails"
        style={{
          backgroundImage: `url(
        https://media.themoviedb.org/t/p/w1920_and_h800_multi_faces/${datails.backdrop_path}.jpg
        )`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          width: "100%",
          minHeight: "80vh",
        }}
      >
        <div className="backgroundFlur">
          <div className="container">
            <div className="movieDatails">
              <div className="movieDatails--left">
                <img
                  src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${datails.poster_path}`}
                  alt="img"
                />
              </div>
              <div className="movieDatails--right">
                <h1>
                  {datails.title}{" "}
                  <span>({String(datails.release_date)?.slice(0, 4)})</span>
                </h1>
                <p> {datails.genres?.map((el) => el.name)?.join(", ")}</p>
                <h6>
                  {datails.release_date}
                  {datails.runtime && datails.runtime > 0
                    ? `---RunTime---${Math.floor(datails.runtime / 60)}h ${
                        datails.runtime % 60
                      }m`
                    : ""}
                </h6>
                <div
                  className="movieDatails--right__cercle"
                  style={{ width: 70, height: 70 }}
                >
                  <CircularProgressbar
                    value={Math.round(datails.vote_average * 10)}
                    text={`${Math.round(datails.vote_average * 10)}`}
                    styles={buildStyles({
                      textColor: "white",
                      pathColor: getColor(
                        Math.round(datails.vote_average * 10)
                      ),
                      textSize: "30px",
                      trailColor: "#204529",
                    })}
                  />
                </div>
                <div className="iconsTMDB">
                  <div className="icon">
                    <BiSolidSpreadsheet />
                  </div>
                  <div className="icon">
                    <a onClick={() => addToFavorite(datails)}>
                      <IoMdHeart />
                    </a>
                  </div>
                  <div className="icon">
                    <FaBookmark />
                  </div>
                </div>
                <h2>{datails.tagline}</h2>
                <h4>Обзор</h4>
                <h3>{datails.overview}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Actors kinoId={movieId} />
      <Video videoId={movieId} />
    </>
  );
};

export default MovieDetails;
