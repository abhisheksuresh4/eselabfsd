import React from 'react';

const DogBreedCard = ({ breed }) => {
  const { name, description, life_span, weight, hypoallergenic } = breed;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-bold text-gray-800 mb-3">{name}</h3>
      
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-semibold text-gray-600 mb-1">Description:</h4>
          <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold text-gray-600 mb-1">Lifespan:</h4>
          <p className="text-gray-700 text-sm">{life_span}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold text-gray-600 mb-1">Weight Range:</h4>
          <p className="text-gray-700 text-sm">{weight?.metric || 'N/A'}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold text-gray-600 mb-1">Hypoallergenic:</h4>
          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
            hypoallergenic ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {hypoallergenic ? 'Yes' : 'No'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DogBreedCard;
