import { useState, useEffect } from "react";
import { PagesSlider } from "../PagesSlider";
import fetchApi from "../../api/fetchApi";

export const TVsport = () => {
  const [movies, setMovie] = useState([]);
  useEffect(() => {
    async function getAll() {

      const monthNames = [
        "JANUARY",
        "FEBRUARY",
        "MARCH",
        "APRIL",
        "MAY",
        "JUNE",
      ];

      let allMovies = [];

      try {
        const requests = monthNames.map((currentMonth) =>
          fetchApi.getPremier(currentMonth),
        );

        const responses = await Promise.all(requests);

        for (const res of responses) {
          if (res.ok) {
            const data = await res.json();
            if (data.items) {
              allMovies = [...allMovies, ...data.items];
            }
          }
        }

        const sportMovies = allMovies.filter((movie) =>
          movie.genres.some(({ genre }) => genre === "спорт"),
        );
        setMovie(sportMovies);
      } catch (error) {
        console.error("Ошибка сети или сервера:", error);
      }
    }
    getAll();
  }, []);

  return <PagesSlider movies={movies} />;
};
