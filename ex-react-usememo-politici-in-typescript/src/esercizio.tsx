// 🎯 Bonus
// Scegli un esercizio tra Carrello della Spesa, Lista di Politici, Autocomplete e Web Developer Signup del Modulo 2 – Advanced React e riscrivilo in React + TypeScript.
// Tipizza:
//     le props dei componenti
//     eventuali hook (useState, useReducer, useRef, useContext)
// Avvia il progetto e verifica che tutte le tipizzazioni siano corrette.

// Lista di Politici
// 📌 Milestone 1: Recuperare e visualizzare i dati
//     Effettua una chiamata API a
//     http://localhost:3333/politicians
//     Salva la risposta in uno stato React (useState).
//     Mostra i politici in una lista di card, visualizzando almeno le seguenti proprietà:
//         Nome (name)
//         Immagine (image)
//         Posizione (position)
//         Breve biografia (biography)
// Obiettivo: Caricare e mostrare i politici in un’interfaccia chiara e leggibile.

// 📌 Milestone 2: Implementare la ricerca ottimizzata
//     Aggiungi un campo di ricerca (<input type="text">) sopra la lista dei politici.
//     Permetti all’utente di filtrare i risultati in base a nome o biografia (se il testo cercato è incluso). Suggerimento: Creare un array derivato filtrato, che viene aggiornato solo quando cambia la lista di politici o il valore della ricerca.
//     ❌ Non usare useEffect per aggiornare l’array filtrato.
// Obiettivo: Migliorare le prestazioni evitando ricalcoli inutili quando il valore della ricerca non cambia.

// 📌 Milestone 3: Ottimizzare il rendering delle card con React.memo
//     Attualmente, ogni volta che l’utente digita nella barra di ricerca, tutte le card vengono ri-renderizzate, anche quelle che non sono cambiate.
//     Usa React.memo() per evitare il ri-render delle card quando le loro props non cambiano.
//     Aggiungi un console.log() dentro il componente Card per verificare che venga renderizzato solo quando necessario.
// Obiettivo: Se la lista filtrata cambia, solo le nuove card devono essere renderizzate, mentre le altre rimangono in memoria senza essere ridisegnate.

// 🎯 Bonus: Filtrare anche per posizione politica (position)
//     Creare un array derivato che contiene tutte le posizioni politiche (position) disponibili, ma senza duplicati.
//     Aggiungere un <select> sopra la lista che permette di filtrare i politici anche in base alla loro posizione.
//     Modificare l’array filtrato per tenere conto sia della stringa di ricerca, sia della posizione selezionata.


import React, { useState, useEffect, useMemo, memo } from "react";

const API_URL = "http://localhost:3333";

type Politician = {
  name: string;
  image: string;
  position: string;
  biography: string;
};

function isPolitician(dati: unknown): dati is Politician {
  return (
    dati !== null &&
    typeof dati === "object" &&
    "name" in dati && typeof dati.name === "string" &&
    "image" in dati && typeof dati.image === "string" &&
    "position" in dati && typeof dati.position === "string" &&
    "biography" in dati && typeof dati.biography === "string"
  );
}


export default function Main() {
  const [politicians, setPoliticians] = useState<Politician[]>([]);
  const [search, setSearch] = useState<string>("");
  const [searchPosition, setSearchPosition] = useState<string>("");

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function handleSearchPosition(event: React.ChangeEvent<HTMLSelectElement>) {
    setSearchPosition(event.target.value);
  }

    useEffect(() => {
    async function fetchPoliticians() {
      try {
        const response = await fetch(`${API_URL}/politicians`);
        if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status} ${response.statusText}`);
        }
        const responseData: unknown = await response.json();
            if (
                Array.isArray(responseData) && 
                responseData.every(isPolitician)
            ) {
                setPoliticians(responseData);
                // console.log(responseData);
            } else {
          console.error("Formato dei dati non valido:", responseData);
        }

      } catch (error) {
        console.error("Errore nella richiesta:", error);
      }
    }
    fetchPoliticians();
  }, []);

  const otherfilteredPoliticians: string[] = useMemo(() => {
    return politicians.reduce((acc: string[], p: Politician) => {
      if (!acc.includes(p.position)) {
        return [...acc, p.position];
      }
      return acc;
    }, []);
  }, [politicians]);

  const filteredPoliticians: Politician[] = useMemo(() => {
    const lowerSearch: string = search.toLowerCase();
    return politicians.filter((p: Politician) => {
      const matchesSearch: boolean =
        p.name.toLowerCase().includes(lowerSearch) ||
        p.biography.toLowerCase().includes(lowerSearch);

      const matchesPosition: boolean =
        searchPosition === "" || p.position === searchPosition;

      return matchesSearch && matchesPosition;
    });
  }, [politicians, search, searchPosition]);

   const Card = memo(function Card({ politician }: { politician: Politician }) {
    // console.log(`Render Card: ${politician.name}`);
      return (
      <div className="card">
        <img
          src={politician.image}
          alt={`Foto di ${politician.name}`}
          className="card-image"
        />
        <div className="card-content">
          <h2 className="card-name">{politician.name}</h2>
          <p className="card-position">{politician.position}</p>
          <p className="card-biography">{politician.biography}</p>
        </div>
      </div>
    );
  });

  return (
    <div>
      <select
        value={searchPosition}
        onChange={handleSearchPosition}
      >
        <option value="">Filtra per posizione</option>
        {otherfilteredPoliticians.map((p, i) => (
          <option key={i} value={p}>
            {p}
          </option>
        ))}
      </select>
      <h1>Lista Politici</h1>
       <input
        type="text"
        placeholder="Cerca per nome o biografia..."
        value={search}
        onChange={handleSearch}
      />
      <ul>
        {politicians.map((p, i) => (
          <li key={i}>
            <img src={p.image} alt={p.name} width={50} />
            <h2>{p.name}</h2>
            <p>{p.position}</p>
            <p>{p.biography}</p>
          </li>
        ))}
      </ul>
      {filteredPoliticians.map((p, i) => (
        <Card key={i} politician={p} />
      ))}
    </div>
  );
}