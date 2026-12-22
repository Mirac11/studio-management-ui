import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import FormField from '../components/FormField.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useApiData } from '../hooks/useApiData.js';
import { createMember, deleteMember, getMembers } from '../services/memberService.js';
import { confirmDelete } from '../utils/confirmDelete.js';
import { formatMoney } from '../utils/format.js';
import { validateName } from '../utils/validation.js';

export default function MembersPage() {
  const { data: members, loading, error, reload } = useApiData(getMembers);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  // Arama yalnızca ekrandaki listeyi süzer; API'ye yeni istek gitmez.
  const visible = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('tr-TR');
    return (members ?? []).filter((m) => m.name.toLocaleLowerCase('tr-TR').includes(term));
  }, [members, search]);

  async function handleCreate(event) {
    event.preventDefault();
    // Arayüz doğrulaması: boş veya tek harfli ad API'ye hiç gönderilmez.
    const problem = validateName(name, 'Üye adı');
    setNameError(problem);
    if (problem) return;
    setBusy(true);
    try {
      const member = await createMember(name.trim());
      setMessage({ type: 'success', text: `${member.name} eklendi (kimlik ${member.id}).` });
      setName('');
      reload();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setBusy(false);
    }
  }

  // Sil'e basınca DELETE /api/members/deleteMember/{id} gider. id, tıklanan satırdaki üyeden gelir;
  // bu yüzden aynı adlı iki üyeden yalnızca seçilen silinir. Başarılıysa liste API'den yeniden okunur.
  async function handleDelete(member) {
    if (!confirmDelete(`${member.name} (kimlik ${member.id})`)) return;
    setBusy(true);
    try {
      await deleteMember(member.id);
      setMessage({ type: 'success', text: `${member.name} (kimlik ${member.id}) silindi.` });
      reload();
    } catch (err) {
      // Örn. 409: "… adlı üyenin 2 aidat kaydı var …"
      setMessage({ type: 'error', text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page">
      <PageHeader title="Üyeler" description="Üye ekleyin, detayına girip düzenleyin veya silin. Aynı adlı üyeler kimlik numarasıyla ayrılır." />
      <Alert message={message} onClose={() => setMessage(null)} />

      <form className="card form-row" onSubmit={handleCreate} noValidate>
        <FormField label="Yeni üye adı" error={nameError}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ör. Deniz Kaya" />
        </FormField>
        <button className="btn btn-primary" type="submit" disabled={busy}>+ Üye ekle</button>
      </form>

      <div className="toolbar-row">
        <input className="search" type="search" placeholder="Üye ara…" value={search}
          onChange={(e) => setSearch(e.target.value)} aria-label="Üye ara" />
        {members && <span className="muted">{visible.length} / {members.length} üye</span>}
      </div>

      <StatusMessage loading={loading} error={error} onRetry={reload} empty={visible.length === 0}
        emptyText={search ? 'Aramaya uyan üye yok.' : 'Henüz üye yok.'}>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>#</th><th>Ad Soyad</th><th>Aylık aidat</th><th className="actions-col">İşlemler</th></tr>
            </thead>
            <tbody>
              {visible.map((member) => (
                <tr key={member.id}>
                  <td className="muted">{member.id}</td>
                  {/* Detay sayfasına üyenin kimliği adresle gönderilir: /uyeler/12 */}
                  <td><Link className="strong-link" to={`/uyeler/${member.id}`}>{member.name}</Link></td>
                  <td>{member.monthlyFee > 0 ? formatMoney(member.monthlyFee) : <span className="muted">Tanımsız</span>}</td>
                  <td className="actions">
                    <Link className="btn btn-light btn-sm" to={`/uyeler/${member.id}`}>Detay / Düzenle</Link>
                    <button className="btn btn-danger btn-sm" type="button" onClick={() => handleDelete(member)} disabled={busy}>Sil</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StatusMessage>
    </section>
  );
}
