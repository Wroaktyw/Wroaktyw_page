/* ==========================================================
   data-clubs.js: PRZYKŁADOWE KLUBY I ZAWODNICY
   Wszystkie dane są PRZYKŁADOWE. Nie wpisuj tu prawdziwych
   imion, nazwisk ani zdjęć bez zgody klubu i opiekunów.
   Pole photo: ścieżka do zdjęcia; null = sygnet WROAKTYW.
   ========================================================== */
window.CLUBS = [
  {
    id: "klub-a",
    name: "Klub A",
    league: "klasa rozgrywkowa WZPN (przykład)",
    description: "Przykładowy opis klubu. Tekst zostanie zastąpiony danymi klubu po przekazaniu zgody.",
    players: [
      { name: "Zawodnik 1 (PRZYKŁAD)", position: "Bramkarz", year: 2000, number: 1, photo: null },
      { name: "Zawodnik 2 (PRZYKŁAD)", position: "Obrońca", year: 2001, number: 4, photo: null },
      { name: "Zawodnik 3 (PRZYKŁAD)", position: "Pomocnik", year: 1999, number: 8, photo: null },
      { name: "Zawodnik 4 (PRZYKŁAD)", position: "Napastnik", year: 2002, number: 9, photo: null }
    ]
  },
  {
    id: "klub-b",
    name: "Klub B",
    league: "klasa rozgrywkowa WZPN (przykład)",
    description: "Przykładowy opis drugiego klubu.",
    players: [
      { name: "Zawodnik 5 (PRZYKŁAD)", position: "Bramkarz", year: 1998, number: 12, photo: null },
      { name: "Zawodnik 6 (PRZYKŁAD)", position: "Obrońca", year: 2000, number: 3, photo: null },
      { name: "Zawodnik 7 (PRZYKŁAD)", position: "Pomocnik", year: 2001, number: 6, photo: null },
      { name: "Zawodnik 8 (PRZYKŁAD)", position: "Napastnik", year: 1999, number: 11, photo: null }
    ]
  },
  {
    id: "klub-c",
    name: "Klub C",
    league: "klasa rozgrywkowa WZPN (przykład)",
    description: "Przykładowy opis trzeciego klubu.",
    players: [
      { name: "Zawodnik 9 (PRZYKŁAD)", position: "Bramkarz", year: 2001, number: 1, photo: null },
      { name: "Zawodnik 10 (PRZYKŁAD)", position: "Obrońca", year: 1997, number: 5, photo: null },
      { name: "Zawodnik 11 (PRZYKŁAD)", position: "Pomocnik", year: 2000, number: 10, photo: null },
      { name: "Zawodnik 12 (PRZYKŁAD)", position: "Napastnik", year: 2003, number: 7, photo: null }
    ]
  }
];
