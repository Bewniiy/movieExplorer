import MovieCard from "./MovieCard";
import type { MovieType } from "./App";

type TrendingMovieProps = {
  filterMovies: MovieType[];
};

function TrendingMovie({ filterMovies }: TrendingMovieProps) {
  return (
    <div className="bg-[#0a0f18] pb-50">
      <div className="flex">
        <span className="text-white font-bold w-full text-xl px-15 py-7">
          Trending Movies
        </span>
        <span className="font-bold text-[#1171d3] flex w-full justify-end px-15 py-7">
          View All
        </span>
      </div>
      <div className="flex flex-wrap gap-7 px-15">
        {filterMovies?.length > 0
          ? filterMovies?.map((movie, index) => (
              <MovieCard
                key={index}
                name={movie.name}
                image={movie.image}
                year={movie.year}
              />
            ))
          : Array(8)
              .fill(null)
              .map((_, index) => (
                <div key={index}>
                  <div className="w-55 h-75 bg-[#121924] rounded-2xl animate-pulse"></div>
                  <div className="h-4 bg-[#121924] rounded-sm w-43 mt-3"></div>
                  <div className="h-3 bg-[#121924] rounded-sm w-30 mt-3 mb-3"></div>
                </div>
              ))}
      </div>
    </div>
  );
}

export default TrendingMovie;
