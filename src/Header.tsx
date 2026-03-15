import CircleUserIcon from "./circleUser.svg?react";
import BellRingIcon from "./bellRing.svg?react";
function Header() {
  return (
    <div className="bg-[#12171f] flex h-15">
      <div className="text-white font-bold px-20 py-5">MovieExplorer</div>
      <div className="gap-5 flex w-full pl-80">
        <button className="text-[#d7d7d8]">Home</button>
        <button className="text-[#d7d7d8]">Browse</button>
        <button className="text-[#d7d7d8]">MyList</button>
        <button className="text-[#d7d7d8]">New Releases</button>
        <div className="flex gap-9 py-5 pl-90 justify-end">
          <BellRingIcon className="w-5 h-5 text-white" />
          <CircleUserIcon className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
}
export default Header;
