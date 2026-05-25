import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MainPage } from "./pages/MainPage";
import searchContext from "./useContext/searchContext";
import { Router } from "./Router";
import { MoviePage } from "./pages/MoviePage";
import { SearchStation } from "./components/SearchStation";
import { Footer } from "./components/Footer";
import { TVsport } from "./components/MenuPages/TVsport";
import { ForChildren } from "./components/MenuPages/ForChildren";
import { TVseries } from "./components/MenuPages/TVseries";
import { MoviesPage } from "./components/MenuPages/MoviesPage";

function App() {
  const [isSearchMovie, setIsSearchMovie] = useState(false);

  const router = {
    "/sport": TVsport,
    "/children": ForChildren,
    "/TVseries": TVseries,
    "/movies": MoviesPage,
    "/movie/:id": MoviePage,
    "/": MainPage,
    "*": () => <div>Not found the page</div>,
  };

  return (
    <searchContext.Provider value={{ isSearchMovie, setIsSearchMovie }}>
      <Navbar />
      {isSearchMovie ? <SearchStation /> : null}
      <Router router={router} />
      <Footer />
    </searchContext.Provider>
  );
}

export default App;
