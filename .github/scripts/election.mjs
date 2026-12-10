import { createHmac, createPrivateKey, createPublicKey, webcrypto } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const { subtle } = webcrypto;
const registry = process.argv[2];
const globals = { window: {} };
vm.runInNewContext(await readFile("profiles.js", "utf8"), globals);
const { github, closesAt, profiles, roles, initialCandidates } = globals.window.election;
const roleIds = Object.keys(roles);
const deadline = Date.parse(closesAt);
const own = (object, key) => Object.hasOwn(object, key);

function reject(message) {
  throw new Error(message);
}

if (!github.publicKey || !registry || !Number.isFinite(deadline)) reject("Configuration du scrutin incomplète.");
const privateKey = createPrivateKey(process.env.ELECTION_PRIVATE_KEY);
const spki = createPublicKey(privateKey).export({ format: "der", type: "spki" }).toString("base64");
if (spki !== github.publicKey) reject("La clé privée ne correspond pas au scrutin.");
const keyBytes = privateKey.export({ format: "der", type: "pkcs8" });
const decryptionKey = await subtle.importKey("pkcs8", keyBytes,
  { name: "RSA-OAEP", hash: "SHA-256" }, false, ["decrypt"]);

const candidates = structuredClone(initialCandidates);
for (const role of roleIds) {
  if (candidates[role].some(id => !own(profiles, id))) reject("Un candidat initial manque dans la liste des membres.");
}
const members = Object.entries(profiles).map(([id, profile]) => ({ id, name: profile.name }))
  .sort((first, second) => first.name.localeCompare(second.name, "fr"));
const accountByMember = new Map();
const memberByAccount = new Map();
const voters = new Set();
const votersByRole = Object.fromEntries(roleIds.map(role => [role, []]));
const tallies = Object.fromEntries(roleIds.map(role => [role, Object.create(null)]));
const receipts = Object.create(null);

async function readBallot(body) {
  const match = /^LAMEN-VOTE-1 ([A-Za-z\d_-]+)\.([A-Za-z\d_-]+)\.([A-Za-z\d_-]+)$/.exec(body?.trim() || "");
  if (!match || body.length > 6000) reject("Format du bulletin invalide.");
  const [wrappedKey, iv, encrypted] = match.slice(1).map(part => Buffer.from(part, "base64url"));
  const rawKey = await subtle.decrypt("RSA-OAEP", decryptionKey, wrappedKey);
  const aesKey = await subtle.importKey("raw", rawKey, "AES-GCM", false, ["decrypt"]);
  const clear = await subtle.decrypt({ name: "AES-GCM", iv }, aesKey, encrypted);
  const ballot = JSON.parse(Buffer.from(clear).toString("utf8"));
  if (ballot?.electionId !== github.electionId) reject("Ce bulletin appartient à un autre scrutin.");
  return ballot;
}

function countBallot(ballot, account) {
  if (ballot.type === "candidate") {
    const { member: candidate, role } = ballot;
    if (!own(roles, role) || !own(profiles, candidate) || candidates[role].includes(candidate)) return false;
    candidates[role].push(candidate);
    return true;
  }
  const member = ballot.member;
  if (ballot.type !== "ballot" || !own(profiles, member) ||
      typeof ballot.receipt !== "string" || !/^[0-9a-f-]{36}$/.test(ballot.receipt) || own(receipts, ballot.receipt) ||
      !ballot.choices ||
      typeof ballot.choices !== "object" || Array.isArray(ballot.choices)) return false;
  if ((memberByAccount.has(account) && memberByAccount.get(account) !== member) ||
      (accountByMember.has(member) && accountByMember.get(member) !== account)) return false;
  const choices = Object.entries(ballot.choices);
  if (!choices.length || choices.some(([role, candidate]) => !own(roles, role) ||
      !candidates[role].includes(candidate) || votersByRole[role].includes(member))) return false;
  accountByMember.set(member, account);
  memberByAccount.set(account, member);
  for (const [role, candidate] of choices) {
    votersByRole[role].push(member);
    tallies[role][candidate] = (tallies[role][candidate] || 0) + 1;
  }
  voters.add(member);
  receipts[ballot.receipt] = member;
  return true;
}

const ledgerPath = path.join(registry, "bulletins.jsonl");
const history = (await readFile(ledgerPath, "utf8").catch(error => {
  if (error.code === "ENOENT") return "";
  throw error;
})).trimEnd();
const acceptedIssues = new Set();
for (const line of history ? history.split("\n") : []) {
  const record = JSON.parse(line);
  if (acceptedIssues.has(record.issue) || !/^[0-9a-f]{64}$/.test(record.account) ||
      !countBallot(await readBallot(record.body), record.account)) reject("Le registre existant est incohérent.");
  acceptedIssues.add(record.issue);
}

const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"));
if (process.env.ELECTION_RECOVERY_PATH) {
  if (event.issue || process.env.GITHUB_EVENT_NAME !== "workflow_dispatch") reject("Reprise du bulletin non autorisée.");
  const original = JSON.parse(await readFile(process.env.ELECTION_RECOVERY_PATH, "utf8"));
  if (original?.title !== "Bulletin chiffré · Lámɛn Labs" || original.lastEditedAt !== null) {
    reject("Seul un dépôt GitHub non modifié peut être retraité.");
  }
  event.issue = {
    number: original.number, body: original.body, created_at: original.createdAt,
    user: { type: original.author?.__typename, id: original.author?.databaseId },
  };
}
if (event.issue && !acceptedIssues.has(event.issue.number)) {
  const issue = event.issue;
  const accountId = issue.user?.id;
  const received = Date.parse(issue.created_at);
  if (!github.enabled || issue.user?.type !== "User" || !Number.isSafeInteger(accountId) || accountId < 1 ||
      !Number.isFinite(received) || received >= deadline) reject("Compte GitHub invalide ou scrutin fermé.");
  const account = createHmac("sha256", keyBytes).update(github.electionId + ":" + accountId).digest("hex");
  let ballot;
  try {
    ballot = await readBallot(issue.body);
  } catch {
    reject("Bulletin chiffré invalide.");
  }
  if (!countBallot(ballot, account)) reject("Choix invalide, nom déjà associé ou vote déjà enregistré pour ce poste.");
  const record = JSON.stringify({ issue: issue.number, account, date: issue.created_at, body: issue.body.trim() });
  await writeFile(ledgerPath, (history ? history + "\n" : "") + record + "\n");
}

const results = { electionId: github.electionId, phase: "ouvert", members, candidates,
  voters: [...voters], votersByRole, tallies, receipts };
await writeFile(path.join(registry, "resultats.json"), JSON.stringify(results, null, 2) + "\n");
