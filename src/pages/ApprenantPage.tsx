

import { Calendar } from "../components/Calendar";


import Header from "./header";

const ApprenantPage = () => {
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec Logo */}
     <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Planning des Formations
            </h2>
            <p className="text-gray-600 mt-2">
              Consultez votre planning de formation jour par jour
            </p>
          </div>

          <Calendar />
        </div>
      </main>
    </div>
  );
};

export default ApprenantPage;
