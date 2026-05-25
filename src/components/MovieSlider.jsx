import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { RouterLink } from "./RouterLink";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const MovieSlider = ({ title, movies }) => {
  if (!movies || movies.length === 0) return null;
  return (
    <div className="max-w-full py-8 bg-gray-950">
      <h2 className="text-white text-xl font-bold mb-4 px-10">{title}</h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={7}
        navigation
        pagination={{ clickable: true }}
        className="px-10"
      >
        {movies.map((movie) => {
          const id = movie.kinopoiskId || movie.filmId;

          return (
            <SwiperSlide key={id}>
              <div className="relative group aspect-[2/3] overflow-hidden rounded-xl bg-neutral-900 shadow-md">
                <RouterLink
                  to={`/movie/${id}`}
                  src={movie.posterUrl}
                  alt={movie.nameRu || movie.nameEn}
                  className="absolute inset-0 group-hover:scale-110 transition-transform duration-300 h-full w-full object-cover"
                  movie={movie}
                />
                <div className="absolute inset-0 bg-black/80 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="flex flex-col w-full items-baseline gap-1 text-white">
                    <h1 className="text-2xl font-bold text-green-500">
                      {movie.ratingKinopoisk ||
                        movie.rating ||
                        Number((Math.random() * (8.8 - 7.1) + 7.1).toFixed(1))}
                    </h1>
                    <h1 className="text-lg font-extrabold leading-tight line-clamp-2">
                      {movie.nameRu || movie.nameEn}
                    </h1>
                    <h2 className="text-neutral-400 text-xs">
                      {movie.year}{" "}
                      {movie.genres?.map(({ genre }) => `${genre} `)}
                    </h2>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};
