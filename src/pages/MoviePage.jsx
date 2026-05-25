import { RouterLink } from "../components/RouterLink";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import fetchApi from "../api/fetchApi";

export const MoviePage = (props) => {
  const { id } = props;

  const [movie, setMovie] = useState([]);
  const [movieById, setMovieById] = useState([]);
  const [movieSimilars, setMovieSimilars] = useState([]);

  const [description, setDescription] = useState(true);

  useEffect(() => {
    async function getById() {
      try {
        const response = await fetchApi.getById(id);
        const data = await response.json();

        setMovie(data);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    }
    getById();

    async function getDataById() {
      try {
        const response = await fetchApi.getDataById(id);
        const data = await response.json();
        setMovieById(data);

        if (!response.ok) {
          throw new Error(response.status);
        }
      } catch (error) {
        console.log(error);
      }
    }
    getDataById();
    async function getSimilars() {
      try {
        const response = await fetchApi.getSimilarsById(id);
        const data = await response.json();
        setMovieSimilars(data);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    }
    getSimilars();
  }, [id]);

  const max = 8.8;
  const min = 7.1;

  if (!movie || movie.length === 0) {
    return (
      <div className="h-screen bg-black text-white flex items-center justify-center">
        Загрузка...
      </div>
    );
  }
  return (
    <>
      <div className="container mx-auto absolute">
        <section className="relative h-[630px] bg-black overflow-hidden">
          <img
            src={movie?.posterUrl}
            alt="Background"
            className="absolute inset-0 h-full  w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent backdrop-blur-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-black/100 via-transparent to-transparent">
              <div className="flex justify-between items-end px-15 py-7 gap-3">
                <div className="flex flex-col justify-center items-start gap-8">
                  <div className="flex relative h-[370px] w-[270px] rounded-lg">
                    <img
                      src={movie?.posterUrl}
                      alt="Background"
                      className="absolute rounded-2xl h-full w-full"
                    />
                  </div>
                  <div className="flex flex-col justify-center items-start gap-4 px-2">
                    <h1 className="text-2xl font-extrabold">{movie.nameRu}</h1>
                    <div className="flex justify-center items-center text-xl gap-3">
                      <h2 className="">{movie.year}</h2>
                      <h2 className="">
                        {movie.countries
                          ?.slice(0, 2)
                          .map(({ country }) => country)}
                      </h2>
                      <div className="flex flex-row justify-center items-center text-xl">
                        <h2>
                          {movie.genres
                            ?.slice(0, 2)
                            .map(({ genre }) => ` ${genre}`)}
                        </h2>
                      </div>
                    </div>
                  </div>
                  <form action={movie.webUrl}>
                    <button
                      className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#374151] via-[#f43f5e] to-[#ff0000] hover:scale-105 duration-300 transit hover:shadow-[0_0_20px_rgba(227,30,82,0.5)] w-[150px]"
                      type="submit"
                    >
                      Cмотреть
                    </button>
                  </form>
                </div>
                <div className="flex px-3 py-3 items-center justify-start bg-neutral-600 backdrop-blur-2xl rounded-md">
                  <span className="text-2xl text-neutral-900">
                    {movie.ratingAgeLimits?.replace("age", "") || "16"}+
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="flex justify-start items-center mx-16">
          <div className=" flex flex-col justify-start items-baseline gap-7">
            <div className="flex justify-start items-center space-x-5 ">
              <button
                type="button"
                id="button1"
                onClick={() => setDescription(true)}
                className="relative text-white text-xl group"
              >
                <span className={`text-neutral-${description ? 100 : 500}`}>
                  Описание
                </span>
                {description ? (
                  <span className="absolute left-0 bottom-0 h-[2px] bg-red-600 w-full "></span>
                ) : (
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-neutral-300 transition-all duration-300 group-hover:w-full "></span>
                )}
              </button>
              <button
                type="button"
                id="button2"
                onClick={() => setDescription(false)}
                className="relative text-white text-xl group"
              >
                <span className={`text-neutral-${!description ? 100 : 500}`}>
                  В главных ролях
                </span>
                {!description ? (
                  <span className="absolute left-0 bottom-0 h-[2px] bg-red-600 w-full "></span>
                ) : (
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-neutral-300 transition-all duration-300 group-hover:w-full "></span>
                )}
              </button>
            </div>
            {description ? (
              <div className="flex justify-between w-full gap-80 px-4 border-t border-white/5">
                <div className="flex-1 space-y-6 pt-4">
                  <p className="text-gray-200 leading-relaxed text-base font-light max-w-2xl">
                    {movie.description || "Описание временно отсутствует..."}
                  </p>
                  <div className="flex gap-6 text-[11px] text-gray-500 font-medium tracking-wider uppercase">
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500/50"></span>
                      {movie.ratingAgeLimits?.replace("age", "") || "16"}+
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                      {movie.filmLength} минут
                    </span>
                  </div>
                </div>
                <div className="w-[380px] space-y-8">
                  {[
                    {
                      label: "Кинопоиск",
                      value: movie.ratingKinopoisk,
                      color: "text-[#ff6600]",
                    },
                    {
                      label: "IMDb",
                      value: movie.ratingImdb || "7.9",
                      color: "text-[#f5c518]",
                    },
                    {
                      label: "Критики",
                      value: movie.ratingMetacritic || "82",
                      color: "text-[#66cc33]",
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-1 group">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] text-gray-300 uppercase tracking-widest font-bold">
                          {item.label}
                        </span>
                        <span
                          className={`text-2xl font-light tracking-tighter ${item.color}`}
                        >
                          {item.value || "—"}
                        </span>
                      </div>
                      <div className="h-[1px] w-full bg-white/5 overflow-hidden">
                        <div
                          className={`h-full bg-current opacity-30 transition-all duration-1000 ${item.color}`}
                          style={{
                            width: `${item.value > 10 ? item.value : item.value * 10}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 w-full">
                {movieById.slice(0, 15).map(({ nameRu, posterUrl }) => (
                  <div className="flex items-center rounded-full w-[330px] m-3 px-1 h-[80px] bg-neutral-800">
                    <img
                      src={posterUrl}
                      alt=""
                      className="rounded-full p-2 w-[80px] h-[80px]"
                    />
                    <span className="text-xl ml-2">{nameRu}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {movieSimilars?.items?.length > 0 && (
          <div className="flex flex-col ml-16 mr-20 mt-10 gap-10 overflow-hidden">
            <span className="text-2xl">Похожие</span>
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={"5"}
              navigation
              pagination={{ clickable: false }}
              className="w-full max-w-full overflow-hidden"
              centeredSlides={false}
            >
              {movieSimilars?.items?.map((movie) => (
                <SwiperSlide key={movie.filmId} style={{ width: "224px" }}>
                  <div className="relative group aspect-[2/3] overflow-hidden rounded-xl">
                    <RouterLink
                      to={`/movie/${movie.filmId}`}
                      src={movie.posterUrl}
                      alt={movie.nameRu}
                      className="absolute group-hover:scale-110 transition-transform duration-300 h-full w-full"
                      movie={movie}
                    />
                    <div className="absolute inset-0 bg-black/80 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-full w-full pointer-events-none">
                      <div className="flex flex-col w-full items-baseline mt-55 ml-3 pb-10 gap-2">
                        <>
                          <h1>
                            {movie.ratingKinopoisk
                              ? movie.ratingKinopoisk
                              : Number(
                                  (Math.random() * (8.8 - 7.1) + 7.1).toFixed(
                                    1,
                                  ),
                                )}
                          </h1>

                          <h1 className="font-extrabold text-2xl">
                            {movie.nameRu}
                          </h1>
                        </>
                        <h2 className="text-neutral-100">
                          {movie.year && movie.year}{" "}
                          {movie.genres &&
                            movie.genres.map(({ genre }) => `${genre} `)}
                        </h2>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </>
  );
};
