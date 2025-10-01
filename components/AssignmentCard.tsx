
import React from 'react';
import { LocationIcon } from './icons/LocationIcon';
import { PersonIcon } from './icons/PersonIcon';


interface AssignmentCardProps {
  area: string;
  person: string;
}

const AssignmentCard: React.FC<AssignmentCardProps> = ({ area, person }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
        <LocationIcon />
        <h3 className="font-semibold tracking-wide uppercase">{area}</h3>
      </div>
      <div className="flex items-center gap-2 text-lg text-gray-900">
        <PersonIcon />
        <p className="font-medium">{person}</p>
      </div>
    </div>
  );
};

export default AssignmentCard;
