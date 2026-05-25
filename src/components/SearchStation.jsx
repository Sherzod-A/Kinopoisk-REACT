import { useContext, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { RouterLink } from "./RouterLink";
import searchContext from "../useContext/searchContext";
import { X } from "lucide-react";
import fetchApi from "../api/fetchApi";

export const SearchStation = () => {
  const { setIsSearchMovie } = useContext(searchContext);
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);

  const searchRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, [results]);

  useEffect(() => {
    let timerId;

    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
          setIsSearchMovie(false);
        }, 200);
      }
    };

    window.addEventListener("mousedown", handleClick);

    return () => {
      window.removeEventListener("mousedown", handleClick);
      clearTimeout(timerId);
    };
  }, [setIsSearchMovie]);

  useEffect(() => {
    if (keyword.trim().length === 0) {
      setResults([]);
      return;
    }

    async function getBySearch(searchKey) {
      try {
        const response = await fetchApi.getByQuery(searchKey);
        if (!response.ok) throw new Error("Ошибка сети или неверный токен");

        const data = await response.json();
        setResults(data.films || []);
      } catch (error) {
        console.error("Ошибка при поиске фильмов:", error);
      }
    }

    const timer = setTimeout(() => {
      getBySearch(keyword);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsSearchMovie(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setIsSearchMovie]);

  return (
    <div
      ref={containerRef}
      className={`w-full bg-black text-white ${results.length === 0 ? "h-[80px]" : "h-[440px]"} transition-all duration-300 py-4`}
    >
      <div className="flex items-center w-[1400px] mb-6 mx-10 pb-2 border-b-2 border-red-700 bg-black">
        <svg
          className="w-5 h-5 text-gray-500 mr-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          ref={searchRef}
          onChange={(e) => setKeyword(e.target.value)}
          value={keyword}
          type="text"
          placeholder="Поиск..."
          className="w-full bg-transparent text-white placeholder-gray-600 text-base border-none outline-none focus:ring-0 p-0"
        />
        <X
          className="cursor-pointer text-gray-400 hover:text-white"
          onClick={() => setIsSearchMovie(false)}
        />
      </div>

      {results.length > 0 && (
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={7}
          navigation
          pagination={{ clickable: true }}
          className="px-10"
        >
          {results.map((movie) => (
            <SwiperSlide key={movie.filmId} style={{ width: "224px" }}>
              <div
                onClick={() => setIsSearchMovie(false)}
                className="relative group aspect-[2/3] overflow-hidden rounded-xl bg-neutral-900 cursor-pointer"
              >
                <RouterLink
                  to={`/movie/${movie.filmId}`}
                  src={movie.posterUrl}
                  alt={movie.nameRu || "Постер фильма"}
                  className="absolute inset-0 group-hover:scale-110 transition-transform duration-300 h-full w-full object-cover"
                  movie={movie}
                />
                <div className="absolute inset-0 bg-black/80 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <h1 className="text-2xl font-bold text-green-500 mb-1">
                    {movie.ratingKinopoisk ||
                      (Math.random() * (8.8 - 7.1) + 7.1).toFixed(1)}
                  </h1>
                  <h1 className="text-base font-bold text-white leading-tight mb-1">
                    {movie.nameRu || movie.nameEn}
                  </h1>
                  <h2 className="text-neutral-400 text-xs">
                    {movie.year} {movie.genres?.map(({ genre }) => `${genre} `)}
                  </h2>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};
