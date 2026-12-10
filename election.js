"use strict";

const { endpoint, github, closesAt, roles, profiles, initialCandidates } = window.election;
const byId = id => document.getElementById(id);
const githubVoting = github?.enabled === true;
const demo = !githubVoting && !endpoint;
const closingTime = Date.parse(closesAt);
const memberSelect = byId("member");
const positions = byId("positions");
const votePositions = byId("vote-positions");
const ballot = byId("ballot");
const profileDialog = byId("profile");
const reviewDialog = byId("review");
let state;
let proposal;
let reviewedBallot;
let submittedAs;

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function tell(message) {
  byId("status").textContent = message;
}

function electionClosed() {
  return state?.phase === "termine" || Date.now() >= closingTime;
}

function startCountdown() {
  if (!Number.isFinite(closingTime)) return;
  const closingDate = byId("closing-date");
  closingDate.dateTime = new Date(closingTime).toISOString();
  closingDate.textContent = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris", dateStyle: "full", timeStyle: "short",
  }).format(closingTime) + " (heure de Paris)";
  byId("vote-deadline").hidden = false;
  const countdown = byId("vote-countdown");
  const update = () => {
    const remaining = state?.phase === "termine" ? 0 : Math.max(0, Math.ceil((closingTime - Date.now()) / 1000));
    const days = Math.floor(remaining / 86400);
    const hours = Math.floor(remaining / 3600) % 24;
    const minutes = Math.floor(remaining / 60) % 60;
    const seconds = remaining % 60;
    countdown.textContent = remaining ? days + " j " + hours + " h " + minutes + " min " + seconds + " s" : "Vote clos";
    return remaining > 0;
  };
  if (!update()) return;
  const interval = setInterval(() => {
    if (update()) return;
    clearInterval(interval);
    if (state) render();
    if (reviewDialog.open) {
      byId("review-message").textContent = "Le vote est clos.";
      byId("submit-ballot").disabled = true;
    }
  }, 1000);
}

function nameOf(id) {
  return state.members.find(member => member.id === id)?.name || id;
}

function portrait(id, name) {
  if (Object.hasOwn(profiles, id) && profiles[id].hasPortrait !== false) {
    const image = node("img", "portrait");
    image.src = "assets/portraits/" + id + ".jpg";
    image.alt = "";
    return image;
  }
  const initials = node("span", "portrait initials", name.split(/\s+/).slice(0, 2).map(part => part[0]).join(""));
  initials.setAttribute("aria-hidden", "true");
  return initials;
}

function candidateIds(role) {
  return state.candidates[role] || [];
}

function showMemberPicker(role) {
  proposal = undefined;
  byId("back-to-members").hidden = true;
  byId("close-profile").textContent = "Fermer la liste";
  byId("nominate").hidden = true;

  const title = node("h2", "", "Suggérer un candidat");
  title.id = "profile-title";
  const content = byId("profile-content");
  const list = node("ul", "member-picker");
  const registered = candidateIds(role);
  for (const member of state.members) {
    const item = node("li");
    const alreadyRegistered = registered.includes(member.id);
    const button = renderPerson(member.id, alreadyRegistered ? "Déjà candidat à ce poste" : "");
    button.disabled = alreadyRegistered;
    button.addEventListener("click", () => showProfile(member.id, role, true));
    item.append(button);
    list.append(item);
  }
  content.replaceChildren(node("p", "profile-role", roles[role]), title, list);
  if (!state.members.length) content.append(node("p", "count", "Aucun membre dans le registre."));
  if (!profileDialog.open) profileDialog.showModal();
  else list.querySelector("button:not(:disabled)")?.focus();
}

function showProfile(id, role, isSuggestion = false) {
  proposal = isSuggestion ? { member: id, role } : undefined;
  byId("back-to-members").hidden = !isSuggestion;
  byId("close-profile").textContent = "Fermer la fiche";
  const name = nameOf(id);
  const details = Object.hasOwn(profiles, id) ? profiles[id] : undefined;
  const heading = node("div", "profile-heading");
  const text = node("div");
  const title = node("h2", "", name);
  title.id = "profile-title";
  text.append(node("p", "profile-role", roles[role]), title);
  if (details?.affiliation) text.append(node("p", "affiliation", details.affiliation));
  heading.append(portrait(id, name), text);

  const content = byId("profile-content");
  content.replaceChildren(heading);
  if (details?.bio) content.append(...details.bio.split("\n\n").map(paragraph => node("p", "bio", paragraph)));
  else if (!details) content.append(node("p", "bio", "La fiche de ce membre reste à compléter."));
  if (details?.topics?.length) {
    const topics = node("ul", "topics");
    topics.append(...details.topics.map(topic => node("li", "", topic)));
    content.append(topics);
  }
  if (details?.links?.length) {
    const links = node("ul", "profile-links");
    for (const [label, url] of details.links) {
      const item = node("li");
      const link = node("a", "", label);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link);
      links.append(item);
    }
    content.append(links);
  }
  if (isSuggestion) content.append(node("p", "affiliation", githubVoting
    ? "Confirmez la suggestion sur GitHub avec votre compte de membre, puis actualisez cette page."
    : "La candidature apparaîtra dans le bulletin après confirmation."));
  const message = node("p", "status");
  message.id = "profile-message";
  message.setAttribute("role", "status");
  content.append(message);
  byId("nominate").hidden = !isSuggestion;
  if (!profileDialog.open) profileDialog.showModal();
  else byId("back-to-members").focus();
}

function renderPerson(id, subtitle) {
  const button = node("button", "candidate");
  button.type = "button";
  const name = nameOf(id);
  const text = node("span");
  text.append(node("strong", "", name));
  if (subtitle) text.append(node("small", "", subtitle));
  button.append(portrait(id, name), text);
  return button;
}

function renderCandidate(id, role) {
  const item = node("li");
  const button = renderPerson(id, "Voir la fiche électorale");
  button.addEventListener("click", () => showProfile(id, role));
  item.append(button);
  return item;
}

function renderChoices(role, previous) {
  const field = node("fieldset", "choices");
  field.append(node("legend", "visually-hidden", roles[role]));
  for (const id of candidateIds(role)) {
    const row = node("label", "choice");
    const input = node("input");
    input.type = "radio";
    input.name = role;
    input.value = id;
    input.required = true;
    input.checked = previous === id;
    row.append(input, node("span", "", nameOf(id)));
    field.append(row);
  }
  return field;
}

function renderTally(role) {
  const tally = node("dl", "tally");
  for (const id of candidateIds(role)) {
    const row = node("div");
    const count = state.tallies[role]?.[id] || 0;
    row.append(node("dt", "", nameOf(id)), node("dd", "", count + " voix"));
    tally.append(row);
  }
  return tally;
}

function renderPosition(role, label) {
  const card = node("article", "position");
  const ids = candidateIds(role);
  card.append(node("h3", "", label));
  if (ids.length) {
    const candidates = node("ul", "candidates");
    candidates.append(...ids.map(id => renderCandidate(id, role)));
    card.append(candidates);
  } else {
    card.append(node("p", "count", "Aucune candidature"));
  }
  if (!electionClosed()) {
    const button = node("button", "button", "Suggérer un candidat");
    button.type = "button";
    button.addEventListener("click", () => showMemberPicker(role));
    card.append(button);
  }
  return card;
}

function renderVotePosition(role, label, voter, previous) {
  const row = node("article", "vote-position");
  const selection = node("div", "vote-selection");
  selection.append(node("h3", "", label));
  if (!candidateIds(role).length) {
    selection.append(node("p", "count", "Aucune candidature"));
    row.append(selection);
    return row;
  }

  const voters = state.votersByRole[role] || [];
  if (electionClosed()) {
    selection.append(node("p", "count", "Vote clos"));
  } else if (voters.includes(voter)) {
    selection.append(node("p", "count", "Votre vote est enregistré pour ce poste."));
  } else {
    selection.append(renderChoices(role, previous));
  }

  const results = node("div", "vote-results");
  results.append(node("h4", "", "Voix et votants"), renderTally(role));
  if (voters.length) {
    const list = node("ul", "voter-list");
    list.setAttribute("aria-label", "Membres ayant voté pour " + label);
    list.append(...voters.map(id => node("li", "", nameOf(id))));
    results.append(list);
  } else {
    results.append(node("p", "count", "Aucun votant pour ce poste."));
  }
  row.append(selection, results);
  return row;
}

function renderVote() {
  const voter = submittedAs || memberSelect.value;
  const previous = new FormData(ballot);
  const { members, voters } = state;
  const closed = electionClosed();
  const locked = Boolean(submittedAs);
  memberSelect.replaceChildren(new Option("Choisir votre nom", ""));
  for (const member of members) memberSelect.add(new Option(member.name, member.id));
  if (members.some(member => member.id === voter)) memberSelect.value = voter;
  memberSelect.disabled = locked;
  byId("identity").hidden = closed;
  byId("member-selection").hidden = locked;
  byId("member-hint").textContent = voters.includes(voter)
    ? "Les votes déjà enregistrés sous ce nom sont verrouillés."
    : githubVoting ? "Choisissez votre nom. Il sera lié à votre compte GitHub au premier vote accepté."
      : "Sélectionnez votre propre nom.";
  const confirmation = byId("member-confirmation");
  confirmation.hidden = !locked;
  if (locked) {
    const count = Object.values(state.votersByRole).filter(votersForRole => votersForRole.includes(voter)).length;
    const label = demo ? "Bulletin de test enregistré au nom de " : "Bulletin enregistré au nom de ";
    confirmation.textContent = label + nameOf(voter) + ". " + count + " sur " + Object.keys(roles).length + " postes votés.";
  }
  byId("vote-title").textContent = closed ? "Résultats du vote" : "Vote";
  byId("turnout").textContent = voters.length + " sur " + members.length + " membres ont voté.";
  votePositions.replaceChildren(...Object.entries(roles).map(([role, label]) =>
    renderVotePosition(role, label, voter, previous.get(role))));
  byId("ballot-actions").hidden = !votePositions.querySelector("input[type=radio]");
}

function renderBoardSummary() {
  const closed = electionClosed();
  const status = closed ? "Scrutin clos" : "Décompte provisoire";
  byId("board-status").textContent = status + " · " + state.voters.length + " sur " + state.members.length + " membres ont voté";
  byId("board-member-heading").textContent = closed ? "Personne élue" : "En tête";
  const rows = Object.entries(roles).map(([role, label]) => {
    const candidates = candidateIds(role);
    const tallies = state.tallies[role] || {};
    const mostVotes = Math.max(0, ...candidates.map(id => tallies[id] || 0));
    const votersForRole = state.votersByRole[role]?.length || 0;
    const leaders = candidates.filter(id => mostVotes > 0 && tallies[id] === mostVotes);
    const row = node("tr");
    const position = node("th", "", label);
    position.scope = "row";
    let result = candidates.length ? "Aucune voix enregistrée" : "Aucune candidature";
    if (leaders.length === 1) result = nameOf(leaders[0]);
    if (leaders.length > 1) result = "Égalité entre " + leaders.map(nameOf).join(" et ");
    row.append(position, node("td", leaders.length === 1 ? "board-member" : "", result),
      node("td", "", mostVotes + " / " + votersForRole));
    return row;
  });
  byId("board-results").replaceChildren(...rows);
  byId("bureau").hidden = false;
  byId("board-link").hidden = false;
}

function render() {
  byId("refresh").hidden = demo;
  positions.replaceChildren(...Object.entries(roles).map(([role, label]) => renderPosition(role, label)));
  renderVote();
  renderBoardSummary();
}

async function request(payload) {
  const response = await fetch(endpoint, payload ? {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(payload),
  } : { cache: "no-store" });
  if (!response.ok) throw new Error("Le registre est temporairement inaccessible.");
  const reply = await response.json();
  if (!reply.ok) throw new Error(reply.error || "L’opération a échoué.");
  return reply.state;
}

async function readGitHubResults() {
  const query = new URLSearchParams({ ref: "registre-scrutin", lecture: String(Date.now()) });
  const contents = "https://api.github.com/repos/" + github.repository + "/contents/resultats.json?" + query;
  const current = await fetch(contents, {
    cache: "no-store", headers: { Accept: "application/vnd.github.raw+json" },
  }).catch(() => null);
  const raw = "https://raw.githubusercontent.com/" + github.repository + "/refs/heads/registre-scrutin/resultats.json";
  const response = current?.ok ? current : await fetch(raw, { cache: "no-store" });
  if (!response.ok) throw new Error("Le registre GitHub est temporairement inaccessible.");
  const results = await response.json();
  if (results.electionId !== github.electionId) throw new Error("Le registre GitHub ne correspond pas à ce scrutin.");
  return results;
}

async function githubSubmission(payload) {
  const bytes = base64 => Uint8Array.from(atob(base64), character => character.charCodeAt(0));
  const base64url = buffer => btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  const publicKey = await crypto.subtle.importKey("spki", bytes(github.publicKey),
    { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
  const aesKey = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const receipt = payload.type === "ballot" ? crypto.randomUUID() : undefined;
  const clear = new TextEncoder().encode(JSON.stringify({ ...payload, receipt, electionId: github.electionId }));
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, clear);
  const wrappedKey = await crypto.subtle.encrypt("RSA-OAEP", publicKey, await crypto.subtle.exportKey("raw", aesKey));
  const body = "LAMEN-VOTE-1 " + [wrappedKey, iv, encrypted].map(base64url).join(".");
  const params = new URLSearchParams({ title: "Bulletin chiffré · Lámɛn Labs", body });
  if (receipt && !submittedAs) {
    try {
      const pending = JSON.parse(sessionStorage.getItem(pendingBallotsKey) || "[]");
      pending.push({ receipt, member: payload.member });
      sessionStorage.setItem(pendingBallotsKey, JSON.stringify(pending));
    } catch { /* GitHub vérifie toujours l’identité si le stockage de l’onglet est indisponible. */ }
  }
  window.location.assign("https://github.com/" + github.repository + "/issues/new?" + params);
}

const demoKey = "lamen-labs-elections-demo-v2";
const voterKey = demo ? demoKey + ":voter:demo" : "lamen-labs-elections-voter:" + (githubVoting ? github.electionId : endpoint);
const pendingBallotsKey = voterKey + ":pending";
function demoState() {
  const members = Object.entries(profiles)
    .map(([id, data]) => ({ id, name: data.name }))
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  try {
    const saved = JSON.parse(sessionStorage.getItem(demoKey));
    if (saved?.votersByRole) {
      for (const [role, tally] of Object.entries(saved.tallies)) {
        if (Object.keys(tally).some(id => !saved.candidates[role]?.includes(id))) {
          delete saved.tallies[role];
          delete saved.votersByRole[role];
        }
      }
      saved.voters = [...new Set(Object.values(saved.votersByRole).flat())];
      return { ...saved, members };
    }
  } catch { /* L’aperçu reste utilisable sans stockage navigateur. */ }
  return {
    members, phase: "ouvert", candidates: structuredClone(initialCandidates),
    voters: [], votersByRole: {}, tallies: {},
  };
}

function recordDemo(payload) {
  if (payload.type === "candidate") {
    const ids = candidateIds(payload.role);
    if (ids.includes(payload.member)) throw new Error("Cette candidature est déjà enregistrée.");
    state.candidates[payload.role] = [...ids, payload.member];
  } else {
    const choices = Object.entries(payload.choices);
    if (!choices.length || choices.some(([role, id]) => !candidateIds(role).includes(id))) {
      throw new Error("Choisissez un candidat inscrit pour chaque poste du bulletin.");
    }
    if (choices.some(([role]) => state.votersByRole[role]?.includes(payload.member))) {
      throw new Error("Ce membre a déjà voté pour ce poste.");
    }
    if (!state.voters.includes(payload.member)) state.voters.push(payload.member);
    for (const [role, choice] of choices) {
      state.votersByRole[role] ||= [];
      state.votersByRole[role].push(payload.member);
      state.tallies[role] ||= {};
      state.tallies[role][choice] = (state.tallies[role][choice] || 0) + 1;
    }
  }
  saveDemo();
  return state;
}

function saveDemo() {
  try { sessionStorage.setItem(demoKey, JSON.stringify(state)); } catch { /* Aperçu en mémoire. */ }
}

function rememberVoter(member) {
  submittedAs = member;
  try { sessionStorage.setItem(voterKey, member); } catch { /* La sélection reste verrouillée dans cette page. */ }
}

async function submit(payload, button, dialog, messageId, confirmation) {
  button.disabled = true;
  try {
    if (githubVoting) {
      await githubSubmission(payload);
      return;
    }
    state = demo ? recordDemo(payload) : await request(payload);
    if (payload.type === "ballot") rememberVoter(payload.member);
    dialog.close();
    render();
    if (payload.type === "ballot") byId("vote-status").textContent = "";
    else tell(confirmation);
  } catch (error) {
    byId(messageId).textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

byId("nominate").addEventListener("click", event => {
  if (!proposal) return;
  if (electionClosed()) {
    byId("profile-message").textContent = "Les candidatures sont closes.";
    return;
  }
  submit({ type: "candidate", ...proposal }, event.currentTarget,
    profileDialog, "profile-message", "Candidature ajoutée au bulletin.");
});

byId("back-to-members").addEventListener("click", () => {
  if (proposal) showMemberPicker(proposal.role);
});

ballot.addEventListener("submit", event => {
  event.preventDefault();
  if (electionClosed()) {
    byId("vote-status").textContent = "Le vote est clos.";
    return;
  }
  if (!memberSelect.value) {
    byId("vote-status").textContent = "Sélectionnez votre nom avant de valider votre bulletin.";
    memberSelect.focus();
    return;
  }
  const choices = Object.fromEntries(new FormData(ballot));
  reviewedBallot = { type: "ballot", member: memberSelect.value, choices };
  byId("review-voter").textContent = "Bulletin de " + nameOf(memberSelect.value);
  byId("review-choices").replaceChildren(...Object.entries(choices).flatMap(([role, value]) =>
    [node("dt", "", roles[role]), node("dd", "", nameOf(value))]));
  byId("review-message").textContent = "";
  reviewDialog.showModal();
});

byId("submit-ballot").addEventListener("click", event => {
  if (!reviewedBallot) return;
  if (electionClosed()) {
    byId("review-message").textContent = "Le vote est clos.";
    return;
  }
  submit(reviewedBallot, event.currentTarget, reviewDialog, "review-message");
});

memberSelect.addEventListener("change", () => {
  for (const input of ballot.querySelectorAll("input:checked")) input.checked = false;
  byId("vote-status").textContent = "";
  renderVote();
});

async function refresh() {
  try {
    const firstRender = !state;
    state = githubVoting ? await readGitHubResults() : demo ? demoState() : await request();
    if (!submittedAs) {
      try {
        const votedAs = sessionStorage.getItem(voterKey);
        if (state.voters.includes(votedAs)) {
          submittedAs = votedAs;
        } else if (githubVoting) {
          const pending = JSON.parse(sessionStorage.getItem(pendingBallotsKey) || "[]");
          const confirmed = pending.find(({ receipt, member }) => state.receipts?.[receipt] === member);
          if (confirmed) {
            rememberVoter(confirmed.member);
            sessionStorage.removeItem(pendingBallotsKey);
          }
        }
      } catch { /* La restauration n’est pas nécessaire au vote. */ }
    }
    byId("demo-bar").hidden = !demo;
    render();
    if (firstRender && window.location.hash === "#bureau") byId("bureau").scrollIntoView();
    tell("");
  } catch (error) {
    byId("refresh").hidden = false;
    tell(error.message);
  }
}

byId("refresh").addEventListener("click", refresh);
if (githubVoting) {
  byId("submit-ballot").textContent = "Continuer sur GitHub";
  byId("nominate").textContent = "Continuer sur GitHub";
  byId("ballot-note").textContent = "Confirmez le bulletin chiffré sur GitHub avec votre compte de membre, puis actualisez cette page.";
  window.addEventListener("pageshow", event => {
    if (event.persisted) refresh();
  });
}
startCountdown();
refresh();
