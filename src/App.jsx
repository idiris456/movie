import { Route, Routes } from "react-router-dom";
import "./App.scss";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Popular from "./components/Popular";
import TopRated from "./components/TopRated";
import Home from "./components/Home";
import MovieDetails from "./components/MovieDetails/index";
import ActorDetails from "./components/ActorDetails";
import Search from "./components/Search";
import Favorite from "./components/Favorite";

function App() {
  let routes = [
    {
      id: 1,
      link: "/",
      element: <Home />,
    },
    {
      id: 2,
      link: "/popular",
      element: <Popular />,
    },
    {
      id: 3,
      link: "/topRated",
      element: <TopRated />,
    },
    {
      id: 4,
      link: "/MovieDetails/:movieId",
      element: <MovieDetails />,
    },
    {
      id: 5,
      link: "/MovieDetails/actorDetails/:actorId",
      element: <ActorDetails />,
    },
    {
      id: 6,
      link: "/search/:movieName",
      element: <Search />,
    },
    {
      id: 7,
      link: "/favorite",
      element: <Favorite />,
    },
  ];
  return (
    <div className="app">
      <Header />
      <Routes>
        {routes.map((el) => (
          <Route path={el.link} element={el.element} key={el.id} />
        ))}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
