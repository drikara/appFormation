import Header from "../header";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec Logo */}
      <Header />
      {/* Contenu principal */}
     <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 p-7">
        
      
        <p className="text-gray-600 mb-6 flex items-center justify-between">
          Dashboard des Résultats de Quiz - Suivez les performances de vos apprenants
          <button className="ml-4 inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-md shadow-sm hover:bg-orange-600 transition-colors">
            Importer les résultats  du quiz
          </button>
        </p>
         
        {/* zone d'affichage des resumes globaux KPI */}
        <div className="mb-6 p-4 bg-white rounded-lg shadow-md border border-gray-200">
         
          {/* ici la zone d'affichage des resumes globaux KPI avec des graphiques ou des indicateurs clés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-100 rounded-lg shadow-inner border border-gray-300">
              <h2 className="text-sm font-medium text-gray-900 mb-1">Total Apprenant</h2>
              <p className="text-xl font-bold text-orange-500">150</p>
            </div>
            <div className="p-4 bg-gray-100 rounded-lg shadow-inner border border-gray-300">
              <h2 className ="text-sm font-medium text-gray-900 mb-1">Validés</h2>
              <p className="text-xl font-bold text-orange-500">45</p>
            </div>
            <div className="p-4 bg-gray-100 rounded-lg shadow-inner border border-gray-300">
              <h2 className="text-sm font-medium text-gray-900 mb-1">Quiz Rattrapage</h2>
              <p className="text-xl font-bold text-orange-500">105</p>

            </div>

          </div>
        </div>  
     

        {/* Exemple de tableau de résultats */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead>
              <tr>
                <th className="py-3 px-6 bg-gray-100 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                  Titre du Quiz
                </th>
                <th className="py-3 px-6 bg-gray-100 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                  Score
                </th>
                <th className="py-3 px-6 bg-gray-100 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-4 px-6 text-sm text-gray-900">
                  Quiz 1: Introduction à la Formation
                </td>
                <td className="py-4 px-6 text-sm text-gray-900">85%</td>
                <td className="py-4 px-6 text-sm text-gray-900">2024-06-15</td>
              </tr>
              <tr className="border-t">
                <td className="py-4 px-6 text-sm text-gray-900">
                  Quiz 2: Concepts Avancés
                </td>
                <td className="py-4 px-6 text-sm text-gray-900">92%</td>
                <td className="py-4 px-6 text-sm text-gray-900">2024  -06-20</td>
              </tr>
              {/* Ajoutez plus de lignes de résultats ici */}
            </tbody>
          </table>
        </div>

        {/* Message de fin */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Continuez à suivre vos formations pour améliorer vos compétences !
          </p>
        </div>
       
     </div>

    </div>
  )
}