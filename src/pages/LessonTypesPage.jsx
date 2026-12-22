import CatalogCrud from '../components/CatalogCrud.jsx';
import { createLessonType, deleteLessonType, getLessonTypes, updateLessonType } from '../services/lessonTypeService.js';

const api = { getAll: getLessonTypes, create: createLessonType, update: updateLessonType, remove: deleteLessonType };

export default function LessonTypesPage() {
  return (
    <CatalogCrud
      title="Ders Türleri"
      description="Piyano, Davul gibi dersler. Programda veya üye seçimlerinde kullanılan tür silinemez."
      nameLabel="Ders türü"
      itemLabel="Ders türü"
      api={api}
    />
  );
}
