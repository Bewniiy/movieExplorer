import type { MovieType } from "./App";

function MovieCard({ name, image, year }: MovieType) {
  return (
    <div className="w-60 bg-[04060a#] h-full flex flex-col">
      <img src={image} className="h-70 w-55 pl-4" />
      <div className="text-white font-bold pt-2">{name}</div>
      <div className="text-sm text-[#536075]">{year}</div>
    </div>
  );
}

export default MovieCard;
