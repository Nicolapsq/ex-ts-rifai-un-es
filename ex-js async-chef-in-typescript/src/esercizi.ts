import dayjs from "dayjs";

// Data attuale
const now = dayjs();
console.log("Ora:", now.format("YYYY-MM-DD HH:mm:ss"));

// Parsing di una data
const compleanno = dayjs("1990-05-15");
console.log("Compleanno:", compleanno.format("DD/MM/YYYY"));

// Differenza tra date
const anni = dayjs().diff(compleanno, "year");
console.log(`Età: ${anni} anni`);

// Scegli un esercizio tra Il compleanno dello chef e Dashboard della città del Modulo 1 – Advanced JavaScript e riscrivilo utilizzando TypeScript.
// Tipizza tutte le variabili, funzioni e strutture dati in modo esplicito, e verifica che il comportamento finale sia identico alla versione in JavaScript.
// ✨ Puoi partire da un nuovo progetto Vite oppure aggiungere TypeScript a un progetto esistente.

// ex-js async-chef in TypeScript

// Il compleanno dello Chef
// In questo esercizio, utilizzerai async/await per creare la funzione getChefBirthday(id). Questa funzione accetta un id di una ricetta e deve:

// Recuperare la ricetta da https://dummyjson.com/recipes/{id}
// Estrarre la proprietà userId dalla ricetta
// Usare userId per ottenere le informazioni dello chef da https://dummyjson.com/users/{userId}
// Restituire la data di nascita dello chef

type Ricetta = {
  id: number;
  name: string;
  userId: number;
};

type User = {
  id: number;
  firstName: string;
  birthDate: string;
};

export default function isRicetta(dati: unknown): dati is Ricetta {
  if (
    dati &&
    typeof dati === "object" &&
    "id" in dati &&
    typeof dati.id === "number" &&
    "name" in dati &&
    typeof dati.name === "string" &&
    "userId" in dati &&
    typeof dati.userId === "number"
  ) {
    return true;
  }
  return false;
}

function isUser(dati: unknown): dati is User {
  if (
    dati &&
    typeof dati === "object" &&
    "id" in dati &&
    typeof dati.id === "number" &&
    "firstName" in dati &&
    typeof dati.firstName === "string" &&
    "birthDate" in dati &&
    typeof dati.birthDate === "string"
  ) {
    return true;
  }
  return false;
}

async function getChefBirthday(
  id: number
): Promise<{ ricetta: Ricetta; user: User } | null> {
  try {
    // fetch ricetta
    const responseRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    if (!responseRicetta.ok) {
      throw new Error(
        `Errore HTTP: ${responseRicetta.status} ${responseRicetta.statusText}`
      );
    }
    const responseRicettaData: unknown = await responseRicetta.json();
    if (!isRicetta(responseRicettaData)) {
      throw new Error("Formato ricetta non valido");
    }
    const ricetta: Ricetta = responseRicettaData;

    // fetch user
    const responseUser = await fetch(
      `https://dummyjson.com/users/${ricetta.userId}`
    );
    if (!responseUser.ok) {
      throw new Error(
        `Errore HTTP: ${responseUser.status} ${responseUser.statusText}`
      );
    }
    const responseUserData: unknown = await responseUser.json();
    if (!isUser(responseUserData)) {
      throw new Error("Formato user non valido");
    }
    const user: User = responseUserData;
    return { ricetta, user };
  } catch (err) {
    if (err instanceof Error) {
      console.error("Errore nel recuper dati", err.message);
    } else {
      console.error("Errore sconosciuto", err);
    }
    return null;
  }
}

(async () => {
  try {
    const compleannoChef: {
      ricetta: Ricetta;
      user: User;
    } | null = await getChefBirthday(1);
    console.log("Funzione 1: Data di nascita dello chef:", compleannoChef?.user.birthDate);
  } catch (errore) {
    if (errore instanceof Error) {
      console.error("Errore nel recupero dei dati:", errore.message);
    }
  } finally {
    console.log("Operazione completata");
  }
})();

// Bonus 1
// Attualmente, se la prima richiesta non trova una ricetta, la seconda richiesta potrebbe comunque essere eseguita causando errori a cascata.
// Modifica getChefBirthday(id) per intercettare eventuali errori prima di fare la seconda richiesta.

async function getChefBirthdayBonus1(
  id: number
): Promise<{ ricetta: Ricetta; user: User } | null> {
  try {
    // fetch ricetta
    const responseRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    if (!responseRicetta.ok) {
      throw new Error(
        `Errore HTTP: ${responseRicetta.status} ${responseRicetta.statusText}`
      );
    }
    const responseRicettaData: unknown = await responseRicetta.json();
    if (!isRicetta(responseRicettaData)) {
      throw new Error("Formato ricetta non valido");
    }
    const ricetta: Ricetta = responseRicettaData;

    if (!ricetta) {
      throw new Error(`Ricetta con ID ${id} non trovata`);
    }

    // fetch user
    const responseUser = await fetch(
      `https://dummyjson.com/users/${ricetta.userId}`
    );
    if (!responseUser.ok) {
      throw new Error(
        `Errore HTTP: ${responseUser.status} ${responseUser.statusText}`
      );
    }
    const responseUserData: unknown = await responseUser.json();
    if (!isUser(responseUserData)) {
      throw new Error("Formato user non valido");
    }
    const user: User = responseUserData;

    if (!user) {
      throw new Error(`User con ID ${ricetta.userId} non trovato`);
    }

    return { ricetta, user };
  } catch (err) {
    if (err instanceof Error) {
      console.error("Errore nel recupero dati", err.message);
    } else {
      console.error("Errore sconosciuto", err);
    }
    return null;
  }
}

(async () => {
  try {
    const compleannoChef: {
      ricetta: Ricetta;
      user: User;
    } | null = await getChefBirthdayBonus1(1);
    console.log("Funzione bonus1 Data di nascita dello chef:", compleannoChef?.user.birthDate);
  } catch (errore) {
    if (errore instanceof Error) {
      console.error("Errore nel recupero dei dati:", errore.message);
    }
  } finally {
    console.log("Operazione completata");
  }
})();

// Bonus 2
// Utilizza la libreria dayjs per formattare la data di nascita nel formato giorno/mese/anno.

async function getChefBirthdayBonus2(
  id: number
): Promise<{ ricetta: Ricetta; user: User; dateFormatter: string } | null> {
  try {
    // fetch ricetta
    const responseRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    if (!responseRicetta.ok) {
      throw new Error(
        `Errore HTTP: ${responseRicetta.status} ${responseRicetta.statusText}`
      );
    }
    const responseRicettaData: unknown = await responseRicetta.json();
    if (!isRicetta(responseRicettaData)) {
      throw new Error("Formato ricetta non valido");
    }
    const ricetta: Ricetta = responseRicettaData;

    if (!ricetta) {
      throw new Error(`Ricetta con ID ${id} non trovata`);
    }

    // fetch user
    const responseUser = await fetch(
      `https://dummyjson.com/users/${ricetta.userId}`
    );
    if (!responseUser.ok) {
      throw new Error(
        `Errore HTTP: ${responseUser.status} ${responseUser.statusText}`
      );
    }
    const responseUserData: unknown = await responseUser.json();
    if (!isUser(responseUserData)) {
      throw new Error("Formato user non valido");
    }
    const user: User = responseUserData;

    const dateFormatter = dayjs(user.birthDate).format("DD/MM/YYYY");


    if (!user) {
      throw new Error(`User con ID ${ricetta.userId} non trovato`);
    }

    return { ricetta, user, dateFormatter };
  } catch (err) {
    if (err instanceof Error) {
      console.error("Errore nel recuper dati", err.message);
    } else {
      console.error("Errore sconosciuto", err);
    }
    return null;
  }
}

(async () => {
  try {
    const compleannoChef: {
      ricetta: Ricetta;
      user: User;
      dateFormatter: string
    } | null = await getChefBirthdayBonus2(1);
    console.log("Funzione bonus2 Data di nascita dello chef:", compleannoChef?.dateFormatter);
  } catch (errore) {
    if (errore instanceof Error) {
      console.error("Errore nel recupero dei dati:", errore.message);
    }
  } finally {
    console.log("Operazione completata");
  }
})();