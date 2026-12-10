const ROLES = ["president", "vice", "secretariat", "tresorerie", "science", "technique", "communication"];
const PHASES = ["ouvert", "candidatures", "vote", "termine"];
const IDENTIFIER = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function doGet() {
  return respond(() => loadElection().state);
}

function doPost(event) {
  return respond(() => {
    const payload = JSON.parse(event.postData.contents);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const election = loadElection();
      const state = election.state;
      if (!state.members.some(member => member.id === payload.member)) {
        throw new ElectionError("Sélectionnez un membre de la liste.");
      }

      if (payload.type === "candidate") {
        registerCandidate(election, payload);
      } else if (payload.type === "ballot") {
        registerBallot(election, payload);
      } else {
        throw new ElectionError("Opération inconnue.");
      }
      SpreadsheetApp.flush();
      return loadElection().state;
    } finally {
      lock.releaseLock();
    }
  });
}

function setupElection() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error("Ouvrez Apps Script depuis le Google Sheet du scrutin.");
  const sheets = {
    Paramètres: ["clé", "valeur"],
    Membres: ["id", "nom"],
    Candidatures: ["poste", "membre", "date"],
    Bulletins: ["membre", "choix", "date"],
  };
  for (const [name, header] of Object.entries(sheets)) {
    const sheet = book.getSheetByName(name) || book.insertSheet(name);
    if (!sheet.getLastRow()) sheet.appendRow(header);
  }
  const settings = book.getSheetByName("Paramètres");
  if (settings.getLastRow() === 1) settings.appendRow(["phase", "ouvert"]);
  PropertiesService.getScriptProperties().setProperty("ELECTION_SPREADSHEET_ID", book.getId());
}

function loadElection() {
  const id = PropertiesService.getScriptProperties().getProperty("ELECTION_SPREADSHEET_ID");
  const book = SpreadsheetApp.openById(id);
  const settings = Object.fromEntries(rows(book.getSheetByName("Paramètres")));
  if (!PHASES.includes(settings.phase)) throw new Error("Phase du scrutin invalide.");
  const phase = settings.phase === "termine" ? "termine" : "ouvert";

  const members = rows(book.getSheetByName("Membres"))
    .filter(([id, name]) => IDENTIFIER.test(id) && name)
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  const memberIds = new Set(members.map(member => member.id));
  if (memberIds.size !== members.length) throw new Error("Identifiants de membres en double.");

  const nominations = book.getSheetByName("Candidatures");
  const ballots = book.getSheetByName("Bulletins");
  const candidates = Object.fromEntries(ROLES.map(role => [role, []]));
  for (const [role, member] of rows(nominations)) {
    if (ROLES.includes(role) && memberIds.has(member) && !candidates[role].includes(member)) {
      candidates[role].push(member);
    }
  }

  const ballotRows = new Map();
  const voters = [];
  const votersByRole = Object.fromEntries(ROLES.map(role => [role, []]));
  const tallies = {};
  for (const [index, [member, values]] of rows(ballots).entries()) {
    if (!memberIds.has(member) || ballotRows.has(member)) continue;
    const saved = JSON.parse(values);
    const choices = {};
    for (const role of ROLES) {
      const choice = saved[role];
      if (!candidates[role].includes(choice)) continue;
      choices[role] = choice;
      votersByRole[role].push(member);
      tallies[role] ||= Object.create(null);
      tallies[role][choice] = (tallies[role][choice] || 0) + 1;
    }
    ballotRows.set(member, { row: index + 2, choices });
    if (Object.keys(choices).length) voters.push(member);
  }
  const state = { phase, members, candidates, voters, votersByRole, tallies };
  return { state, nominations, ballots, ballotRows };
}

function registerCandidate(election, payload) {
  const { phase, candidates } = election.state;
  if (phase === "termine") throw new ElectionError("Les candidatures sont closes.");
  if (!ROLES.includes(payload.role)) throw new ElectionError("Poste inconnu.");
  if (candidates[payload.role].includes(payload.member)) {
    throw new ElectionError("Cette candidature est déjà enregistrée.");
  }
  election.nominations.appendRow([payload.role, payload.member, new Date()]);
}

function registerBallot(election, payload) {
  const { phase, candidates } = election.state;
  if (phase === "termine") throw new ElectionError("Le vote est fermé.");
  if (!payload.choices || typeof payload.choices !== "object") throw new ElectionError("Bulletin invalide.");
  const votes = Object.entries(payload.choices);
  if (!votes.length || votes.some(([role, choice]) =>
    !ROLES.includes(role) || !candidates[role].includes(choice))) {
    throw new ElectionError("Les choix doivent correspondre aux candidatures actuelles. Actualisez le bulletin.");
  }
  const existing = election.ballotRows.get(payload.member);
  if (existing && votes.some(([role]) => Object.hasOwn(existing.choices, role))) {
    throw new ElectionError("Un vote est déjà enregistré sous ce nom pour un des postes.");
  }
  const choices = JSON.stringify({ ...existing?.choices, ...payload.choices });
  if (existing) election.ballots.getRange(existing.row, 2).setValue(choices);
  else election.ballots.appendRow([payload.member, choices, new Date()]);
}

function rows(sheet) {
  return sheet.getDataRange().getDisplayValues().slice(1);
}

class ElectionError extends Error {}

function respond(operation) {
  let result;
  try {
    result = { ok: true, state: operation() };
  } catch (error) {
    result = { ok: false, error: error instanceof ElectionError
      ? error.message
      : "Le registre est temporairement indisponible. Réessayez dans un instant." };
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
