import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { api_key } from "../../API";
import MovieCard from "../MovieCard";
import { MovieContext } from "../../Context";

const Popular = () => {
  const { dark } = useContext(MovieContext);
  const [countPage, setCountPage] = useState(1);
  const [data, setData] = useState([]);
  async function getPopular(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=en-US&page=${countPage}`
    );
    let { data } = res;
    setData(data.results);
  }
  useEffect(() => {
    getPopular(api_key);
  }, [countPage]);
  return (
    <div
      id="popular"
      style={{
        background: dark ? "white" : "black",
        color: dark ? "black" : "white",
      }}
    >
      <div className="container">
        <div className="popular">
          {data.map((el, idx) => (
            <MovieCard el={el} key={el.id} />
          ))}
          <button
            className="buttonBackPage"
            onClick={() => setCountPage(countPage > 1 ? countPage - 1 : 1)}
            style={{
              background: dark ? "black" : "white",
              color: dark ? "white" : "black",
            }}
          >
            Back
          </button>
          <h1>{countPage}</h1>
          <button
            className="buttonNextPage"
            onClick={() => setCountPage(countPage + 1)}
            style={{
              background: dark ? "black" : "white",
              color: dark ? "white" : "black",
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popular;
