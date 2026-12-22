import { useState } from 'react';
import FormField from './FormField.jsx';
import { validateTime } from '../utils/validation.js';

// Oturum ekleme ve düzenleme aynı formu kullanır. Seçim listeleri API'den gelen salon/eğitmen/ders türleridir.
// onSubmit bir Promise döndürür; API hatası (ör. 409 salon dolu) üst bileşende gösterilir.
export default function SessionForm({ initial, lookups, submitLabel, onSubmit, onCancel, busy }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => setValues({ ...values, [field]: e.target.value });

  function handleSubmit(event) {
    event.preventDefault();
    const next = {
      date: values.date ? '' : 'Tarih seçin.',
      time: validateTime(values.time),
      lessonTypeId: values.lessonTypeId ? '' : 'Ders türü seçin.',
      roomId: values.roomId ? '' : 'Salon seçin.',
      trainerId: values.trainerId ? '' : 'Eğitmen seçin.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    onSubmit({
      date: values.date,
      time: values.time,
      lessonTypeId: Number(values.lessonTypeId),
      roomId: Number(values.roomId),
      trainerId: Number(values.trainerId),
    });
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit} noValidate>
      <FormField label="Tarih" error={errors.date}>
        <input type="date" value={values.date} onChange={set('date')} />
      </FormField>
      <FormField label="Saat (SS.dd)" error={errors.time}>
        <input value={values.time} onChange={set('time')} placeholder="17.00" inputMode="decimal" />
      </FormField>
      <FormField label="Ders türü" error={errors.lessonTypeId}>
        <select value={values.lessonTypeId} onChange={set('lessonTypeId')}>
          <option value="">Seçin…</option>
          {lookups.lessonTypes.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </FormField>
      <FormField label="Salon" error={errors.roomId}>
        <select value={values.roomId} onChange={set('roomId')}>
          <option value="">Seçin…</option>
          {lookups.rooms.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </FormField>
      <FormField label="Eğitmen" error={errors.trainerId}>
        <select value={values.trainerId} onChange={set('trainerId')}>
          <option value="">Seçin…</option>
          {lookups.trainers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </FormField>
      <div className="form-buttons">
        <button className="btn btn-primary" type="submit" disabled={busy}>{submitLabel}</button>
        {onCancel && <button className="btn btn-light" type="button" onClick={onCancel}>Vazgeç</button>}
      </div>
    </form>
  );
}
