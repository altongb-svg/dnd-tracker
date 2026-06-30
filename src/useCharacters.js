import { useState, useEffect } from 'react';

export function useCharacters() {
  const [characters, setCharacters] = useState(() => {
    const saved = localStorage.getItem('dnd-characters');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('dnd-characters', JSON.stringify(characters));
  }, [characters]);

  const addCharacter = (char) => {
    setCharacters([...characters, { ...char, id: crypto.randomUUID() }]);
  };

  const updateCharacter = (updatedChar) => {
    setCharacters(characters.map(c => c.id === updatedChar.id ? updatedChar : c));
  };

  const deleteCharacter = (id) => {
    setCharacters(characters.filter(c => c.id !== id));
  };

  const doTransaction = (charId, abilityId, amount) => {
    setCharacters(chars => chars.map(c => {
      if (c.id !== charId) return c;
      return {
        ...c,
        abilities: c.abilities.map(a => {
          if (a.id !== abilityId) return a;
          const newAmount = parseInt(a.currentUses, 10) + parseInt(amount, 10);
          return { ...a, currentUses: newAmount };
        })
      };
    }));
  };

  const shortRest = (selectedIds) => {
    setCharacters(chars => chars.map(c => {
      if (!selectedIds.includes(c.id)) return c;
      return {
        ...c,
        abilities: c.abilities.map(a => 
          a.rechargeType === 'short' ? { ...a, currentUses: parseInt(a.maxUses, 10) } : a
        )
      };
    }));
  };

  const longRest = (selectedIds) => {
    setCharacters(chars => chars.map(c => {
      if (!selectedIds.includes(c.id)) return c;
      return {
        ...c,
        abilities: c.abilities.map(a => 
          { return { ...a, currentUses: parseInt(a.maxUses, 10) }; }
        )
      };
    }));
  };

  return {
    characters,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    doTransaction,
    shortRest,
    longRest
  };
}
