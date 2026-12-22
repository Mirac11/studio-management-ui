import { useState } from 'react';
import Alert from './Alert.jsx';
import FormField from './FormField.jsx';
import PageHeader from './PageHeader.jsx';
import StatusMessage from './StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { confirmDelete } from '../utils/confirmDelete.js';
import { formatMoney } from '../utils/format.js';
import { validateMoney, validateName } from '../utils/validation.js';

// Salonlar, Ders Türleri ve Eğitmenler aynı ekranı paylaşır: listele, ekle, düzenle, sil.
// Hangi API'nin çağrılacağını sayfa "api" prop'u ile verir (ör. roomService fonksiyonları).
// withFee: eğitmenlerde saatlik ücret alanı da gösterilir. renderName: adın nasıl görüneceği (ör. renkli salon etiketi).
export default function CatalogCrud({ title, description, nameLabel, itemLabel, api, withFee = false, renderName }) {
  const { data: items, loading, error, reload } = useApiData(api.getAll);
  const [form, setForm] = useState({ name: '', fee: '' });
  const [formErrors, setFormErrors] = useState({});
  const [editing, setEditing] = useState(null); // { id, name, fee }
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  function validate(values) {
    const errors = { name: validateName(values.name, nameLabel) };
    if (withFee) errors.fee = validateMoney(values.fee, 'Saatlik ücret');
    return errors;
  }

  // Bir API işlemini çalıştırır, sonucu mesajla gösterir ve listeyi API'den yeniden okur.
  async function run(action, successText) {
    setBusy(true);
    try {
      await action();
      setMessage({ type: 'success', text: successText });
      reload();
      return true;
    } catch (err) {
      // 400 / 409 gibi hatalarda API'nin Türkçe nedeni olduğu gibi gösterilir.
      setMessage({ type: 'error', text: err.message });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleCreate(event) {
    event.preventDefault();
    const errors = validate(form);
    setFormErrors(errors);
    if (errors.name || errors.fee) return;
    const name = form.name.trim();
    const ok = await run(
      () => (withFee ? api.create(name, Number(form.fee)) : api.create(name)),
      `${name} eklendi.`,
    );
    if (ok) setForm({ name: '', fee: '' });
  }

  async function handleUpdate(event) {
    event.preventDefault();
    const errors = validate(editing);
    if (errors.name || errors.fee) {
      setMessage({ type: 'error', text: errors.name || errors.fee });
      return;
    }
    const name = editing.name.trim();
    const ok = await run(
      () => (withFee ? api.update(editing.id, name, Number(editing.fee)) : api.update(editing.id, name)),
      `${name} güncellendi.`,
    );
    if (ok) setEditing(null);
  }

  // Sil'e basınca: önce onay, sonra DELETE isteği. Başarılıysa liste yeniden okunur;
  // bağlı oturum varsa API 409 döner ve neden (ör. "… salonunda 24 oturum var") gösterilir.
  async function handleDelete(item) {
    if (!confirmDelete(`${item.name} (${itemLabel})`)) return;
    await run(() => api.remove(item.id), `${item.name} silindi.`);
  }

  return (
    <section className="page">
      <PageHeader title={title} description={description} />
      <Alert message={message} onClose={() => setMessage(null)} />

      <form className="card form-row" onSubmit={handleCreate} noValidate>
        <FormField label={nameLabel} error={formErrors.name}>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={`Yeni ${itemLabel.toLowerCase()}`} />
        </FormField>
        {withFee && (
          <FormField label="Saatlik ücret (₺)" error={formErrors.fee}>
            <input type="number" min="0" step="0.01" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} />
          </FormField>
        )}
        <button className="btn btn-primary" type="submit" disabled={busy}>+ Ekle</button>
      </form>

      <StatusMessage loading={loading} error={error} onRetry={reload} empty={items?.length === 0}
        emptyText={`Henüz ${itemLabel.toLowerCase()} yok. Yukarıdaki formdan ekleyin.`}>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th><th>{nameLabel}</th>
                {withFee && <th>Saatlik ücret</th>}
                <th className="actions-col">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {items?.map((item) => (editing?.id === item.id ? (
                <tr key={item.id} className="editing-row">
                  <td>{item.id}</td>
                  <td><input aria-label={nameLabel} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></td>
                  {withFee && (
                    <td><input aria-label="Saatlik ücret" type="number" min="0" step="0.01" value={editing.fee}
                      onChange={(e) => setEditing({ ...editing, fee: e.target.value })} /></td>
                  )}
                  <td className="actions">
                    <button className="btn btn-primary btn-sm" onClick={handleUpdate} disabled={busy}>Kaydet</button>
                    <button className="btn btn-light btn-sm" type="button" onClick={() => setEditing(null)}>Vazgeç</button>
                  </td>
                </tr>
              ) : (
                <tr key={item.id}>
                  <td className="muted">{item.id}</td>
                  <td className="strong">{renderName ? renderName(item) : item.name}</td>
                  {withFee && <td>{formatMoney(item.hourlyFee)}</td>}
                  <td className="actions">
                    <button className="btn btn-light btn-sm" type="button"
                      onClick={() => setEditing({ id: item.id, name: item.name, fee: item.hourlyFee ?? '' })}>Düzenle</button>
                    <button className="btn btn-danger btn-sm" type="button" onClick={() => handleDelete(item)} disabled={busy}>Sil</button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </StatusMessage>
    </section>
  );
}
