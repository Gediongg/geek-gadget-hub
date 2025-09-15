import LatestReviews from "./LatestReviews";
import Sidebar from "./Sidebar";

const MainContent = () => {
  return (
    <main className="bg-gray-50/30 py-12 lg:py-16 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Latest Reviews */}
          <div className="lg:col-span-2">
            <LatestReviews />
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;