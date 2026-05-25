import { useState, useEffect } from "react";

import { MovieSlider } from "../MovieSlider";
import fetchApi from "../../api/fetchApi";

export const MoviesHorrors = () => {
  const [cartoon, setCartoon] = useState([]);
  useEffect(() => {
    async function getAll() {
      const monthNames = ["MAY"];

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

        const horrorMovies = allMovies.filter((movie) =>
          movie.genres.some(({ genre }) => genre === "ужасы"),
        );

        setCartoon(horrorMovies);
      } catch (error) {
        console.error("Ошибка сети или сервера:", error);
      }
    }
    getAll();
  }, []);

  return <MovieSlider movies={cartoon} title="Ужасы" />;
};
