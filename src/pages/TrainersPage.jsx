import CatalogCrud from '../components/CatalogCrud.jsx';
import { createTrainer, deleteTrainer, getTrainers, updateTrainer } from '../services/trainerService.js';

const api = { getAll: getTrainers, create: createTrainer, update: updateTrainer, remove: deleteTrainer };

export default function TrainersPage() {
  return (
    <CatalogCrud
      title="Eğitmenler"
      description="Eğitmen adı ve saatlik ücreti. Oturumu olan eğitmen silinemez; önce oturumlara başka eğitmen atayın."
      nameLabel="Eğitmen adı"
      itemLabel="Eğitmen"
      api={api}
      withFee
    />
  );
}
