
import { Authorize } from "./Authorize";
import { Menu } from "./Menu";


export const Navbar = () => {

  return (
    <nav className="sticky backdrop-blur-lg top-0 z-50 mx-10">
      <div className="container mx-auto px-6 z-10">
        <div className="flex justify-between items-center h-17 gap-3  ">
          <div className="flex items-center pb-2">
            <a href="/" className="text-5xl font-bold">
              Movie
              <span className="bg-gradient-to-r from-[#374151] via-[#f43f5e] to-[#ff0000] font-extrabold  text-transparent bg-clip-text ">
                TV
              </span>
            </a>
            <Menu />
          </div>
          <Authorize />
        </div>
      </div>
    </nav>
  );
};
