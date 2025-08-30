import React, { useEffect, useState } from "react";
import { MovieContext } from ".";

const RootContext = ({ children }) => {
  const [dark, setDark] = useState(false);
  const [favorite, setFavorite] = useState([]);
  function getFavorite() {
    let res = JSON.parse(localStorage.getItem("favorite"));
    setFavorite(res);
  }
  useEffect(() => {
    getFavorite()
  }, []);
  return (
    <MovieContext.Provider
      value={{
        dark,
        setDark,
        favorite,
        setFavorite,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default RootContext;
