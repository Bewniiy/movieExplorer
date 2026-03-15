import SearchIcon from "./search.svg?react";

type MovieSectionProps = {
  handleSearch: (e: React.SubmitEvent<HTMLFormElement>) => void;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  search: string;
};

function MovieSection({ handleSearch, setSearch, search }: MovieSectionProps) {
  return (
    <div>
      <section>
        <form onSubmit={handleSearch} className="p-7 flex justify-center">
          <div className="border border-[#182536] bg-[#132134] w-fit rounded flex items-center pl-4">
            <SearchIcon width={15} height={15} className="text-white" />
            <input
              className="w-110 rounded-xl text-left p-2 text-[#5d6c83]"
              type="search"
              placeholder="Search for movie,actor,or directors..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            ></input>
            <div className="p-2">
              <button
                className="px-5 py-2 bg-[#137fec] text-white font-bold rounded-xl"
                type="submit"
              >
                Search
              </button>
            </div>
          </div>
        </form>
        <div className="flex gap-3 justify-center pb-15">
          <button className="px-3 py-1 bg-[#137fec] text-white font-bold rounded-2xl">
            Trending
          </button>
          <button className="px-3 py-1 bg-[#172434] text-white rounded-2xl">
            Action
          </button>
          <button className="px-3 py-1 bg-[#172434] text-white rounded-2xl">
            Sci-Fi
          </button>
          <button className="px-3 py-1 bg-[#172434] text-white rounded-2xl">
            Comedy
          </button>
          <button className="px-3 py-1 bg-[#172434] text-white rounded-2xl">
            Drama
          </button>
          <button className="px-3 py-1 bg-[#172434] text-white rounded-2xl">
            Horror
          </button>
          <button className="px-3 py-1 bg-[#172434] text-white rounded-2xl">
            Animation
          </button>
        </div>
      </section>
    </div>
  );
}

export default MovieSection;
