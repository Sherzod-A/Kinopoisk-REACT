import { useState, useEffect } from "react";
import { PagesSlider } from "../PagesSlider";
import fetchApi from "../../api/fetchApi";

export const ForChildren = () => {
  const [cartoon, setCartoon] = useState([]);

  useEffect(() => {
    async function getAll() {
      
      const monthNames = ["JULY"];
      let allMovies = [];

      try {
        const requests = monthNames.map((currentMonth) =>
          fetchApi.getPremier(currentMonth),
        );
        const responses = await Promise.all(requests);

        for (const res of responses) {
          if (res.status === 429) {
            console.error("У вас перевишен лимить");
            continue;
          }
          if (res.status === 200) {
            const data = await res.json();
            allMovies = [...allMovies, ...data.items];
          }
        }

        const cartoon1 = allMovies.filter((movie) =>
          movie.genres.some(
            ({ genre }) =>
              genre === "мультфильм" ||
              genre === "детский" ||
              genre === "аниме",
          ),
        );
        setCartoon(cartoon1);
      } catch (error) {
        console.log(error);
      }
    }
    getAll();
  }, []);

  return <PagesSlider movies={cartoon} />;
};
