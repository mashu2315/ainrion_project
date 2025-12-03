import {
  FiHome,
  FiBarChart2,
  FiUsers,
  FiSettings,
  FiHelpCircle,
} from "react-icons/fi";
import { IoMdClose } from "react-icons/io";

const links = [
  { label: "A", icon: <FiHome /> },
  { label: "B", icon: <FiBarChart2 /> },
  { label: "C", icon: <FiUsers /> },
  { label: "D", icon: <FiSettings /> },
  { label: "E", icon: <FiHelpCircle /> },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Background Overlay (only for small screens) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full bg-slate-900 text-white p-6 z-50 w-[250px] 
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Close button always available */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded bg-slate-700 hover:bg-slate-600"
        >
          <IoMdClose size={20} />
        </button>

        <p className="text-lg font-bold mb-6 mt-6">Dashboard</p>

        <nav className="space-y-3">
          {links.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-700 w-full"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
