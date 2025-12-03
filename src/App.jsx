import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const cards = [{ title: "Div A" }, { title: "Div B" }, { title: "Div C" }];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex flex-1">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main
          className={`flex-1 p-6 transition-all duration-300 ${
            isSidebarOpen ? "lg:ml-[250px]" : "ml-0"
          }`}
        >
          {/* Responsive Grid */}
          <section
            className="
              grid 
              gap-4 
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {cards.map((card) => (
              <div
                key={card.title}
                className="bg-white shadow-md p-6 rounded-xl"
              >
                <h2 className="font-semibold text-lg">{card.title}</h2>
              </div>
            ))}
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
