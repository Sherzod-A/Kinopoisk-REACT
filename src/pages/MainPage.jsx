import { MoviesPremier } from "../components/Collection/MoviesPremier";
import { MoviesCollection } from "../components/Collection/MoviesCollections";
import { CartoonCollection } from "../components/Collection/CartoonCollection";
import { MoviesHorrors } from "../components/Collection/MoviesHorrors";
import { Drama } from "../components/Collection/DramaCollection";

export const MainPage = () => {
  return (
    <>
      <div className="conatiner mx-auto px-5 my-5 z-0">
        <MoviesCollection />
        <MoviesPremier />
        <MoviesHorrors />
        <CartoonCollection />
        <Drama />
      </div>
    </>
  );
};
