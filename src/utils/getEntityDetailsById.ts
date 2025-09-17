import entities from '../entities.json';

const getEntityDetailsById = (id: string) => {
  return entities.find((entity) => entity.id === id);
};

export default getEntityDetailsById;
