

import { CiMenuBurger } from "react-icons/ci";
import { IoIosNotifications } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";

const Header = ({ onToggleSidebar }) => {
  return (
    <header className="bg-white shadow px-4 py-3 sticky top-0 z-40">
      <div className="flex flex-col gap-3 w-full sm:flex-row sm:items-center sm:justify-between">
        <button
          onClick={onToggleSidebar}
          className="p-2"
        >
          <CiMenuBurger size={22} className="hover:scale-105"/>
        </button>

        <div className="flex items-center gap-4">
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
            <IoIosNotifications size={22} />
          </button>
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
            <FaRegUser size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
