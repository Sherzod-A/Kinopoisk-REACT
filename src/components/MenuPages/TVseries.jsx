import { useState, useEffect } from "react";
import { PagesSlider } from "../PagesSlider";
import fetchApi from "../../api/fetchApi";

export const TVseries = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getAll() {
      try {
        const response = await fetchApi.getByCollections()
        const data = await response.json();

        setMovies(data.items || []);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    }
    getAll();
  }, []);

  return <PagesSlider movies={movies} />;
};
