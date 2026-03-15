import AAAIcon from "./aaaa.svg?react";
import ShareIcon from "./shareIcon.svg?react";
function Footer() {
  return (
    <div>
      <div className="bg-[#12171f] flex h-20">
        <div className="text-white font-bold px-20 py-2 flex items-center">
          MovieExplorer
        </div>

        <div className="gap-4 flex w-full justify-center ">
          <button className="text-[#536075]">Terms of Service</button>
          <button className="text-[#536075]">Privacy Policy</button>
          <button className="text-[#536075]">Cookie Settings</button>
          <button className="text-[#536075]">Contact</button>
        </div>
        <div className="flex gap-7 py-2 px-30 justify-end items-center">
          <AAAIcon className="w-4 h-4 text-[#536075]" />
          <ShareIcon className="w-4 h-4 text-[#536075]" />
        </div>
      </div>
      <p className="text-[#536075] bg-[#12171f] pt-5 size-1 w-full h-20 text-center text-sm">
        2024 MovieExplorer.Built for React Developers.
      </p>
    </div>
  );
}
export default Footer;
