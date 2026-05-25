import { useState, useEffect } from "react";
import { MovieSlider } from "../MovieSlider";
import fetchApi from "../../api/fetchApi";

export const MoviesCollection = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getAll() {

      try {
        const response = await fetchApi.getByCollections();
        const data = await response.json();
        setMovies(data.items || []);

      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    }
    getAll();

  }, []);

  return <MovieSlider movies={movies} title="Коллекции фильмов и сериалов" />;
};
