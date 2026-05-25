import { RouterLink } from "./RouterLink";

export const PagesSlider = ({ movies }) => {
  return (
    <>
      <div className="grid grid-cols-6 max-w-full py-8 bg-gray-950 px-5">
        {movies?.map((movie) => (
          <div key={movie.kinopoiskId} className="m-5 relative group aspect-[2/3] overflow-hidden rounded-xl">
            <RouterLink
              to={`/movie/${movie.kinopoiskId}`}
              src={movie.posterUrl}
              alt={movie.nameRu}
              className="absolute group-hover:scale-110 transition-transform duration-300 h-full w-full"
              movie={movie}
            />
            <div className="absolute inset-0 bg-black/80 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-full w-full pointer-events-none">
              <div className="flex flex-col w-full items-baseline mt-45 m-2 ml-4 pb-5">
                <h1 className="text-2xl font-bold">
                  {movie.ratingKinopoisk
                    ? movie.ratingKinopoisk
                    : Number((Math.random() * (8.8 - 7.1) + 7.1).toFixed(1))}
                </h1>
                <h1 className="text-xl font-extrabold">{movie.nameRu}</h1>
                <h2 className="text-neutral-100 text-sm">
                  {movie.year} {movie.genres.map(({ genre }) => `${genre} `)}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
