(async function creerTablePocRegistreIA() {
  const siteUrl = (window._spPageContextInfo && _spPageContextInfo.webAbsoluteUrl)
    || (window.location.origin + (window.location.pathname.match(/^(\/sites\/[^/]+)/i)?.[1] || ""));
  const listTitle = "RegistreIA_POC";

  const ctxRes = await fetch(`${siteUrl}/_api/contextinfo`, {
    method: "POST",
    headers: { Accept: "application/json;odata=nometadata" }
  });
  const { FormDigestValue: digest } = await ctxRes.json();

  const headers = {
    Accept: "application/json;odata=nometadata",
    "Content-Type": "application/json;odata=nometadata",
    "X-RequestDigest": digest
  };

  // Création de la liste
  const listRes = await fetch(`${siteUrl}/_api/web/lists`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      BaseTemplate: 100,
      Title: listTitle,
      Description: "Liste de test Mini-POC Registre IA"
    })
  });
  if (!listRes.ok) {
    console.error("Erreur création liste :", await listRes.text());
    return;
  }
  console.log("Liste créée :", listTitle);

  // Activation du versioning (historique des versions SharePoint)
  await fetch(`${siteUrl}/_api/web/lists/getbytitle('${listTitle}')`, {
    method: "POST",
    headers: { ...headers, "IF-MATCH": "*", "X-HTTP-Method": "MERGE" },
    body: JSON.stringify({ EnableVersioning: true })
  });

  // Colonnes du POC (2 = texte court, 3 = texte multiligne)
  const fields = [
    { Title: "CodeIA", FieldTypeKind: 2 },
    { Title: "Statut", FieldTypeKind: 2 },
    { Title: "Risque", FieldTypeKind: 2 },
    { Title: "Service", FieldTypeKind: 2 },
    { Title: "Proprietaire", FieldTypeKind: 2 },
    { Title: "Description", FieldTypeKind: 3, RichText: false },
    { Title: "JournalJson", FieldTypeKind: 3, RichText: false }
  ];

  for (const f of fields) {
    const r = await fetch(`${siteUrl}/_api/web/lists/getbytitle('${listTitle}')/fields`, {
      method: "POST",
      headers,
      body: JSON.stringify(f)
    });
    console.log(r.ok ? `+ Colonne : ${f.Title}` : `! ${f.Title} : ${await r.text()}`);
  }

  // Insertion de 2 lignes d'exemple
  const now = new Date().toISOString();
  const exemples = [
    {
      Title: "Assistant FAQ RH (POC)",
      CodeIA: "IA-POC-001",
      Statut: "idee",
      Risque: "limite",
      Service: "DRH",
      Proprietaire: "Claire Martin",
      Description: "Demande initiale de chatbot d'aide aux questions RH.",
      JournalJson: JSON.stringify([{ date: now, action: "Création (POC)" }])
    },
    {
      Title: "Scoring dossiers (POC)",
      CodeIA: "IA-POC-002",
      Statut: "prod",
      Risque: "eleve",
      Service: "Finance",
      Proprietaire: "Marc Leroy",
      Description: "Système déjà en production, non modifiable par un demandeur.",
      JournalJson: JSON.stringify([{ date: now, action: "Mise en production (POC)" }])
    }
  ];

  for (const item of exemples) {
    const r = await fetch(`${siteUrl}/_api/web/lists/getbytitle('${listTitle}')/items`, {
      method: "POST",
      headers,
      body: JSON.stringify(item)
    });
    console.log(r.ok ? `✓ Exemple ajouté : ${item.CodeIA}` : `Erreur exemple : ${await r.text()}`);
  }

  console.log("POC prêt !");
})();