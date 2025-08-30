import React, { useContext, useEffect, useState } from "react";
import MovieCard from "./../MovieCard/index";
import { api_key } from "../../API";
import axios from "axios";
import { MovieContext } from "../../Context";
const TopRated = () => {
  const { dark } = useContext(MovieContext);
  const [data, setData] = useState([]);
  async function getTopRated(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=en-US&page=2`
    );
    let { data } = res;
    setData(data.results);
  }
  useEffect(() => {
    getTopRated(api_key);
  }, []);
  return (
    <div
      id="popular"
      style={{
        background: dark ? "#032541" : "rgb(231, 227, 222)",
        color: dark ? "black" : "white",
      }}
    >
      <div className="container">
        <div className="popular">
          {data.map((el) => (
            <MovieCard el={el} key={el.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopRated;
