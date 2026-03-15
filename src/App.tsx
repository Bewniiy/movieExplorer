import axios from "axios";
import { useEffect, useState } from "react";
import Footer from "./Footer";
import Header from "./Header";
import MovieSection from "./MovieSection";
import TrendingMovie from "./TrendingMovie";

export type MovieType = {
  name: string;
  image: string;
  year: string;
};

type MovieResponse = {
  Poster: string;
  Title: string;
  Type: string;
  Year: string;
  imdbID: string;
};

type SearchMovieResponseType = {
  Response: string;
  Search: MovieResponse[];
  totalResults: string;
};

function App() {
  const [movies, setMovie] = useState<MovieType[]>([]);
  const [search, setSearch] = useState("Space");
  const [query, setQuery] = useState("Space");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<SearchMovieResponseType>(
          `https://www.omdbapi.com/?s=${query}&page=1&apikey=196cfd85`,
        );

        if (response.data.Search) {
          const formattedMovies: MovieType[] = response.data.Search.map(
            (movie) => ({
              name: movie.Title,
              image: movie.Poster,
              year: movie.Year,
            }),
          );

          setMovie(formattedMovies);
        }
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };
    fetchData();
  }, [query]);

  const handleSearch = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setQuery(search);
  };

  return (
    <div className="bg-[#0b1d32]">
      <Header />
      <main>
        <p className="text-[50px] text-[#ffffff] text-center pt-10 pb-0 font-bold">
          Explore Your Next
        </p>
        <p className="text-[50px] text-[#137fec] text-center font-bold leading-4">
          Favorite Movie.
        </p>
        <br></br>
        <p className="text-[#78869a] text-center">
          Discovery thousands of movies and TV shows with detailed ratings and
          cast <br></br>info
        </p>
      </main>
      <MovieSection
        handleSearch={handleSearch}
        setSearch={setSearch}
        search={search}
      />
      <TrendingMovie filterMovies={movies} />
      <Footer />
    </div>
  );
}

export default App;
