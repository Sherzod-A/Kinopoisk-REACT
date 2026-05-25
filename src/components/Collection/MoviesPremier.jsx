import { useState, useEffect } from "react";
import { MovieSlider } from "../MovieSlider";
import fetchApi from "../../api/fetchApi";

export const MoviesPremier = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const monthNames = [
      "JANUARY",
      "FEBRUARY",
      "MARCH",
      "APRIL",
      "MAY",
      "JUNE",
      "JULY",
      "AUGUST",
      "SEPTEMBER",
      "OCTOBER",
      "NOVEMBER",
      "DECEMBER",
    ];
    const currentMonth = monthNames[new Date().getMonth()];

    async function getAll() {
      try {
        const response = await fetchApi.getPremier(currentMonth);
        const data = await response.json();
        setMovies(data.items || []);
        
      } catch (err) {

        console.error("Ошибка загрузки:", err);
      }
    }
    getAll();
  }, []);

  return <MovieSlider movies={movies} title="Премьеры фильмов" />;
};
