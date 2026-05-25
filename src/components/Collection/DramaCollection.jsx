import { useState, useEffect } from "react";
import { MovieSlider } from "../MovieSlider";
import fetchApi from "../../api/fetchApi";

export const Drama = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getAll() {
      const monthNames = ["MAY"];

      try {
        const requests = monthNames.map((currentMonth) =>
          fetchApi.getPremier(currentMonth)
        );

        const responses = await Promise.all(requests);

        // 1. ПРОВЕРКА: Превращаем каждый ответ в JSON
        // Используем Promise.all, чтобы дождаться расшифровки всех 12 ответов
        const results = await Promise.all(
          responses.map((res) => {
            if (!res.ok) throw new Error(`Ошибка API: ${res.status}`);
            return res.json();
          }),
        );

        // 2. Теперь results — это массив объектов, в каждом есть поле items
        const allMovies = results.flatMap((data) => data.items || []);

        const dramas = allMovies.filter((movie) =>
          movie.genres.some(({ genre }) => genre === "драма"),
        );

        setMovies(dramas);
      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
      }
    }

    getAll();
  }, []);

  return <MovieSlider movies={movies} title="Драма" />;
};
