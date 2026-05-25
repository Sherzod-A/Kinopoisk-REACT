import fetchApi from "../../api/fetchApi";
import { PagesSlider } from "../PagesSlider";
import { useEffect, useState } from "react";

export const MoviesPage = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getAll() {
      try {
        const response = await fetchApi.getPremier("MARCH");
        const data = await response.json();

        setMovies(data || []);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    }
    getAll();
  }, []);

  return <PagesSlider movies={movies.items} />;
};
