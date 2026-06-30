import { useState } from 'react';
import { useCharacters } from './useCharacters';
import './index.css';

function App() {
  const { characters, addCharacter, updateCharacter, deleteCharacter, doTransaction, shortRest, longRest } = useCharacters();
  const [view, setView] = useState('list'); // list, detail, form, instructions
  const [activeCharId, setActiveCharId] = useState(null);
  
  // Selection state for rests
  const [selectedCharIds, setSelectedCharIds] = useState([]);
  
  // Transaction modal state
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [transCharId, setTransCharId] = useState('');
  const [transAbilityId, setTransAbilityId] = useState('');
  const [transAmount, setTransAmount] = useState(0);

  // Data modal state
  const [showDataModal, setShowDataModal] = useState(false);
  const [importText, setImportText] = useState('');

  const activeChar = characters.find(c => c.id === activeCharId);

  const toggleSelection = (id) => {
    setSelectedCharIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    if (selectedCharIds.length === characters.length) {
      setSelectedCharIds([]);
    } else {
      setSelectedCharIds(characters.map(c => c.id));
    }
  };

  const handleExecuteTransaction = () => {
    if (transCharId && transAbilityId && transAmount !== 0) {
      doTransaction(transCharId, transAbilityId, transAmount);
      setShowTransactionModal(false);
      setTransCharId('');
      setTransAbilityId('');
      setTransAmount(0);
    }
  };

  return (
    <div className="fade-in">
      {view === 'list' && (
        <div className="glass-panel">
          <div className="flex justify-between items-center mb-4 flex-wrap" style={{ gap: '1rem' }}>
            <h1 style={{ margin: 0 }}>Personaggi</h1>
            <div className="flex gap-2 flex-wrap">
              <button className="secondary" onClick={() => setShowDataModal(true)}>💾 Dati</button>
              <button className="secondary" onClick={() => setView('instructions')}>❓ Guida</button>
              <button onClick={() => { setActiveCharId(null); setView('form'); }}>+ Nuovo</button>
            </div>
          </div>
          
          {characters.length > 0 && (
            <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
              <button className="secondary" onClick={() => setShowTransactionModal(true)}>Transazione</button>
              <button onClick={() => shortRest(selectedCharIds)} disabled={selectedCharIds.length === 0}>Riposo Breve</button>
              <button onClick={() => longRest(selectedCharIds)} disabled={selectedCharIds.length === 0}>Riposo Lungo</button>
            </div>
          )}

          {characters.length === 0 ? (
            <p className="text-muted">Nessun personaggio. Creane uno per iniziare!</p>
          ) : (
            <div className="flex-col gap-2">
              <div className="checkbox-wrapper mb-4" style={{ padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <input type="checkbox" checked={selectedCharIds.length === characters.length && characters.length > 0} onChange={toggleAll} />
                <span>Seleziona Tutti</span>
              </div>
              
              {characters.map(char => (
                <div key={char.id} className="flex items-center justify-between" style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'rgba(0,0,0,0.1)' }}>
                  <div className="checkbox-wrapper" style={{ flex: 1 }}>
                    <input type="checkbox" checked={selectedCharIds.includes(char.id)} onChange={() => toggleSelection(char.id)} />
                    <span style={{ cursor: 'pointer', flex: 1, fontWeight: 'bold' }} onClick={() => { setActiveCharId(char.id); setView('detail'); }}>
                      {char.name}
                    </span>
                  </div>
                  <button className="secondary" onClick={() => { setActiveCharId(char.id); setView('detail'); }}>Dettagli</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {view === 'instructions' && (
        <div className="glass-panel">
          <button className="secondary mb-4" onClick={() => setView('list')}>← Torna ai Personaggi</button>
          <h2 className="mb-4">Come funziona D&D Tracker</h2>
          <div className="flex-col gap-4 text-muted" style={{ lineHeight: '1.6' }}>
            <p><strong>D&D Tracker</strong> è un'applicazione web leggera pensata per aiutarti a tenere traccia delle tue capacità durante le sessioni di Dungeons & Dragons.</p>
            
            <div>
              <h3 style={{ color: 'var(--text-color)', marginBottom: '0.5rem' }}>1. Creazione Personaggi</h3>
              <p>Clicca su <strong>+ Nuovo</strong> per creare un personaggio. Puoi assegnargli un nome e fino a 30 <strong>Capacità</strong> (es. <em>Ira Barbarica</em>, <em>Ispirazione Bardica</em>, <em>Recupero Arcano</em>).</p>
            </div>

            <div>
              <h3 style={{ color: 'var(--text-color)', marginBottom: '0.5rem' }}>2. Gestione Capacità</h3>
              <p>Per ogni capacità, imposta gli <strong>Usi Massimi</strong> e il <strong>Tipo di Ricarica</strong> (Riposo Breve o Riposo Lungo).</p>
            </div>

            <div>
              <h3 style={{ color: 'var(--text-color)', marginBottom: '0.5rem' }}>3. Riposi e Ricariche</h3>
              <p>Seleziona uno o più personaggi dalla lista principale usando le spunte. Una volta selezionati, premi <strong>Riposo Breve</strong> o <strong>Riposo Lungo</strong>. Le capacità appropriate verranno automaticamente ricaricate al massimo per i personaggi scelti.</p>
            </div>

            <div>
              <h3 style={{ color: 'var(--text-color)', marginBottom: '0.5rem' }}>4. Transazioni Manuali</h3>
              <p>Se hai bisogno di sommare o sottrarre rapidamente gli usi di una capacità senza entrare nei dettagli del personaggio, usa il pulsante <strong>Transazione</strong> nella schermata principale.</p>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', borderLeft: '4px solid var(--accent)' }}>
              <p style={{ margin: 0 }}><strong>Nota sui Salvataggi:</strong> Tutti i dati sono salvati esclusivamente all'interno del tuo browser. Cambiando browser o pulendo la cronologia/cache, perderai i salvataggi.</p>
            </div>
          </div>
        </div>
      )}

      {view === 'detail' && activeChar && (
        <div className="glass-panel">
          <button className="secondary mb-4" onClick={() => setView('list')}>← Indietro</button>
          <div className="flex justify-between items-center mb-4">
            <h1>{activeChar.name}</h1>
            <div className="flex gap-2">
              <button className="secondary" onClick={() => setView('form')}>Modifica</button>
              <button className="danger" onClick={() => { deleteCharacter(activeChar.id); setView('list'); }}>Elimina</button>
            </div>
          </div>
          
          <div className="flex-col gap-2 mt-4">
            {activeChar.abilities.length === 0 ? (
              <p className="text-muted">Nessuna capacità per questo personaggio.</p>
            ) : (
              activeChar.abilities.map(a => (
                <div key={a.id} style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                  <div className="flex justify-between items-center">
                    <span style={{ fontWeight: 'bold' }}>{a.name}</span>
                    <span style={{ fontSize: '0.8rem', background: 'var(--accent)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      {a.rechargeType === 'short' ? 'Riposo Breve' : 'Riposo Lungo'}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <span style={{ fontSize: '1.2rem' }}>Usi: <strong>{a.currentUses}</strong> / {a.maxUses}</span>
                    <div className="flex gap-2">
                      <button className="secondary" onClick={() => doTransaction(activeChar.id, a.id, -1)}>-1</button>
                      <button className="secondary" onClick={() => doTransaction(activeChar.id, a.id, 1)}>+1</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {view === 'form' && (
        <CharacterForm 
          initialData={activeChar} 
          onSave={(data) => {
            if (activeChar) updateCharacter(data);
            else addCharacter(data);
            setView('list');
          }}
          onCancel={() => setView(activeChar ? 'detail' : 'list')}
        />
      )}

      {showTransactionModal && (
        <div className="modal-overlay" onClick={() => setShowTransactionModal(false)}>
          <div className="glass-panel modal-content" onClick={e => e.stopPropagation()}>
            <h2 className="mb-4">Esegui Transazione</h2>
            
            <div className="flex-col gap-4">
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Personaggio</label>
                <select value={transCharId} onChange={e => { setTransCharId(e.target.value); setTransAbilityId(''); }}>
                  <option value="">-- Seleziona Personaggio --</option>
                  {characters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              {transCharId && (
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Capacità</label>
                  <select value={transAbilityId} onChange={e => setTransAbilityId(e.target.value)}>
                    <option value="">-- Seleziona Capacità --</option>
                    {characters.find(c => c.id === transCharId)?.abilities.map(a => (
                      <option key={a.id} value={a.id}>{a.name} (Attuali: {a.currentUses})</option>
                    ))}
                  </select>
                </div>
              )}

              {transAbilityId && (
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem' }}>Ammontare (Intero)</label>
                  <input type="number" value={transAmount} onChange={e => setTransAmount(parseInt(e.target.value, 10) || 0)} />
                  <small style={{ display: 'block', marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                    Usa valori positivi per aggiungere, negativi per sottrarre.
                  </small>
                </div>
              )}

              <div className="flex justify-between mt-4">
                <button className="secondary" onClick={() => setShowTransactionModal(false)}>Annulla</button>
                <button onClick={handleExecuteTransaction} disabled={!transCharId || !transAbilityId || transAmount === 0}>
                  Applica Transazione
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDataModal && (
        <div className="modal-overlay" onClick={() => setShowDataModal(false)}>
          <div className="glass-panel modal-content" onClick={e => e.stopPropagation()}>
            <h2 className="mb-4">Esporta / Importa Dati</h2>
            
            <div className="flex-col gap-4">
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Esporta Dati</label>
                <textarea 
                  readOnly 
                  value={JSON.stringify(characters)} 
                  style={{ width: '100%', height: '100px', background: 'rgba(0,0,0,0.2)', color: 'white', borderRadius: '8px', padding: '0.5rem', fontFamily: 'monospace', border: '1px solid var(--border-color)' }}
                />
                <small style={{ color: 'var(--text-muted)' }}>Copia questo testo per fare un backup o trasferirlo su un altro dispositivo.</small>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Importa Dati</label>
                <textarea 
                  value={importText}
                  onChange={e => setImportText(e.target.value)}
                  placeholder="Incolla qui i dati esportati..."
                  style={{ width: '100%', height: '100px', background: 'rgba(0,0,0,0.2)', color: 'white', borderRadius: '8px', padding: '0.5rem', fontFamily: 'monospace', border: '1px solid var(--border-color)' }}
                />
                <small style={{ color: 'var(--danger)' }}>Attenzione: l'importazione sovrascriverà tutti i personaggi attuali!</small>
              </div>

              <div className="flex justify-between mt-4">
                <button className="secondary" onClick={() => setShowDataModal(false)}>Chiudi</button>
                <button onClick={() => {
                  try {
                    const parsed = JSON.parse(importText);
                    if (Array.isArray(parsed)) {
                      localStorage.setItem('dnd-characters', JSON.stringify(parsed));
                      window.location.reload();
                    } else {
                      alert("Formato dati non valido. Assicurati di incollare il testo corretto.");
                    }
                  } catch (e) {
                    alert("Errore nell'importazione. Il testo non è un JSON valido.");
                  }
                }} disabled={!importText.trim()}>
                  Importa e Ricarica
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CharacterForm({ initialData, onSave, onCancel }) {
  const [name, setName] = useState(initialData?.name || '');
  const [abilities, setAbilities] = useState(initialData?.abilities || []);

  const addAbility = () => {
    if (abilities.length >= 30) return;
    setAbilities([...abilities, { id: crypto.randomUUID(), name: '', maxUses: 1, currentUses: 1, rechargeType: 'short' }]);
  };

  const updateAbility = (id, field, value) => {
    setAbilities(abilities.map(a => {
      if (a.id !== id) return a;
      const updated = { ...a, [field]: value };
      if (field === 'maxUses') updated.currentUses = value; // Reset current when max changes
      return updated;
    }));
  };

  const removeAbility = (id) => {
    setAbilities(abilities.filter(a => a.id !== id));
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert("Il nome è obbligatorio");
      return;
    }
    const cleanAbilities = abilities.filter(a => a.name.trim() !== '');
    onSave({ id: initialData?.id, name, abilities: cleanAbilities });
  };

  return (
    <div className="glass-panel">
      <h2 className="mb-4">{initialData ? 'Modifica Personaggio' : 'Nuovo Personaggio'}</h2>
      
      <div className="mb-4">
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Nome Personaggio *</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Inserisci il nome..." />
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h3 style={{ margin: 0 }}>Capacità ({abilities.length}/30)</h3>
          <button className="secondary" onClick={addAbility} disabled={abilities.length >= 30}>+ Aggiungi</button>
        </div>
        
        <div className="flex-col gap-4">
          {abilities.map((a, index) => (
            <div key={a.id} style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
              <div className="flex justify-between mb-4">
                <strong>Capacità #{index + 1}</strong>
                <button className="danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} onClick={() => removeAbility(a.id)}>Rimuovi</button>
              </div>
              <div className="flex-col gap-2">
                <input type="text" placeholder="Nome capacità" value={a.name} onChange={e => updateAbility(a.id, 'name', e.target.value)} />
                <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '0.8rem' }}>Usi Massimi</label>
                    <input type="number" min="1" value={a.maxUses} onChange={e => updateAbility(a.id, 'maxUses', parseInt(e.target.value, 10) || 1)} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '0.8rem' }}>Tipo Ricarica</label>
                    <select value={a.rechargeType} onChange={e => updateAbility(a.id, 'rechargeType', e.target.value)}>
                      <option value="short">Riposo Breve</option>
                      <option value="long">Riposo Lungo</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-4">
        <button className="secondary" onClick={onCancel}>Annulla</button>
        <button onClick={handleSave}>Salva Personaggio</button>
      </div>
    </div>
  );
}

export default App;
