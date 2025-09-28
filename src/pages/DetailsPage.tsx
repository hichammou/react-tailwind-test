import ArrowBack from "../assets/icons/arrow-back.svg";
import SearchBar from "../components/Searchbar";
import SimpleCard from "../components/SimpleCard";

const DetailsPage: React.FC = () => {
  return (
    <div id="shipping-details" className="flex h-screen w-full">
      {/* Sidebar */}
      <aside className="w-64 p-6 flex flex-col space-y-8">
        {/* Logo */}
        <div>
          <a href="#start" className="flex gap-2 items-center">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg shadow-md bg-white">
              <img src={ArrowBack} />
            </div>
            <span className="font-medium">Lorem ipsum 10</span>
          </a>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col space-y-6">
          {[
            ["Lorem ipsum", 1],
            ["Lorem ipsum", 2],
            ["Lorem ipsum", 3],
            ["Lorem ipsum", 3],
            ["Lorem ipsum", 2],
          ].map(([label, count], idx) => (
            <div key={idx} className="flex flex-col space-y-2">
              <span className="text-sm text-gray-700">{label}</span>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: count as number }).map((_, i) => (
                  <div
                    key={i}
                    className="w-12 h-8 bg-white rounded-lg shadow-md"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-10 w-full items-end">
        <div className="relative w-full">
          {/* Gradient background circle */}
          <div className="absolute right-5 -top-10 w-[800px] h-[800px] blur-md rounded-full bg-gradient-to-br from-green-200 via-yellow-100 to-blue-200 opacity-60 z-1" />
        </div>

        {/* Search Bar */}
        <div className="mb-6 flex justify-end items-center w-full">
          <SearchBar placeholder="Search by location, N°, service ..." />
        </div>

        {/* Cards */}
        <div className="relative z-10 flex flex-col items-stretch gap-6 w-full max-w-3xl">
          <SimpleCard />
          <SimpleCard />
          <SimpleCard />
        </div>
      </main>
    </div>
  );
};

export default DetailsPage;
