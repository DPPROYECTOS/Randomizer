
import React, { useState, useCallback } from 'react';
import { WAREHOUSE_AREAS } from './constants';
import type { Assignment } from './types';
import RoleInput from './components/RoleInput';
import ResultsTable from './components/ResultsTable';
import { UserGroupIcon } from './components/icons/UserGroupIcon';
import { ShuffleIcon } from './components/icons/ShuffleIcon';

const App: React.FC = () => {
  const [supervisors, setSupervisors] = useState(`Brenda Alvarado
Carolina Dominguez
Mario Roa
Jose de Jesus Navarro
Yessica Argueta
Jessica Rios
Jose Mejia
Martha Lopez
Daniela Estrella
Earvin Monroy`);
  const [managers, setManagers] = useState(`Eduardo Hernández
Gabriel Gonzalez
Joel Luna`);
  const [coordinators, setCoordinators] = useState(`Edgar Ceron
Salomon Alvarez
Jonathan Erazmo`);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRandomize = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setAssignments([]);

    const allPeople = [
      ...supervisors.split('\n'),
      ...managers.split('\n'),
      ...coordinators.split('\n'),
    ].map(p => p.trim()).filter(p => p.length > 0);

    if (allPeople.length === 0) {
      setError('Por favor, ingrese al menos un nombre en cualquier categoría.');
      setIsLoading(false);
      return;
    }

    const restrictions: { [key: string]: string[] } = {
      'Brenda Alvarado': ['Reacondicionado'],
      'Carolina Dominguez': ['Planta alta', 'Alto valor'],
      'Mario Roa': ['Recibo'],
      'Jose de Jesus Navarro': ['Bodega F'],
      'Jose Mejia': ['Empaque TV', 'Empaque Retail'],
      'Martha Lopez': ['Maquila'],
      'Daniela Estrella': ['Mensajeria y distribucion'],
      'Earvin Monroy': ['Empaque Retail', 'Empaque TV'],
    };

    // Fisher-Yates shuffle algorithm
    const shuffle = <T,>(array: T[]): T[] => {
      const shuffledArray = [...array];
      for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
      }
      return shuffledArray;
    };
    
    const maxRetries = 100;
    let validAssignments: Assignment[] | null = null;

    for (let i = 0; i < maxRetries; i++) {
      const shuffledPeople = shuffle(allPeople);
      
      const potentialAssignments: Assignment[] = WAREHOUSE_AREAS.map((area, index) => ({
        area,
        person: shuffledPeople[index % shuffledPeople.length],
      }));

      const isValid = potentialAssignments.every(assignment => {
        const personRestrictions = restrictions[assignment.person];
        return !personRestrictions || !personRestrictions.includes(assignment.area);
      });

      if (isValid) {
        validAssignments = potentialAssignments;
        break;
      }
    }

    setTimeout(() => {
      if (validAssignments) {
        setAssignments(validAssignments);
      } else {
        setError('No se pudo encontrar una asignación válida que cumpla con todas las restricciones. Inténtelo de nuevo o ajuste las listas de personal.');
      }
      setIsLoading(false);
    }, 500);

  }, [supervisors, managers, coordinators]);

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 transition-colors duration-500">
      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl p-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 pb-2">
              Randomizer de Recorridos
            </h1>
            <p className="text-gray-600 mt-2 text-lg">Asignación diaria de áreas en el almacén</p>
          </header>

          <main>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <RoleInput
                id="supervisors"
                label="Supervisores"
                value={supervisors}
                onChange={(e) => setSupervisors(e.target.value)}
                placeholder="Juan Pérez\nAna Gómez..."
                icon={<UserGroupIcon />}
              />
              <RoleInput
                id="managers"
                label="Gerentes"
                value={managers}
                onChange={(e) => setManagers(e.target.value)}
                placeholder="Carlos Rodríguez\nSofía López..."
                icon={<UserGroupIcon />}
              />
              <RoleInput
                id="coordinators"
                label="Coordinadores"
                value={coordinators}
                onChange={(e) => setCoordinators(e.target.value)}
                placeholder="Luis Martínez\nMaría Hernández..."
                icon={<UserGroupIcon />}
              />
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleRandomize}
                disabled={isLoading}
                className="flex items-center justify-center gap-3 w-full max-w-sm px-8 py-4 bg-[#de1f33] text-white font-bold rounded-lg shadow-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-500/50 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generando...
                  </>
                ) : (
                  <>
                    <ShuffleIcon />
                    Generar Recorrido Aleatorio
                  </>
                )}
              </button>
            </div>

            {error && <p className="text-red-600 text-center mt-6 text-sm">{error}</p>}

            {assignments.length > 0 && (
              <div className="mt-10 animate-fade-in">
                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">Asignaciones del Día</h2>
                <div className="mt-6">
                  <ResultsTable assignments={assignments} />
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
