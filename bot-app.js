// Butonul /refresh din tabul Bot cere cursurile direct de la Worker
(function () {
  const WORKER = "https://bot-valutar.smartdeal-buyonline.workers.dev";
  const copiaza = window.copyCmd;
  window.copyCmd = async function (cmd) {
    if (cmd !== "/refresh") return copiaza(cmd);
    const info = document.getElementById("botSyncMeta");
    info.textContent = "Se verifică cursurile...";
    try {
      const r = await (await fetch(WORKER + "/app-refresh", { method: "POST" })).json();
      await window.syncBotFromFirebase();
      info.textContent = r.mesaj;
    } catch (e) {
      info.textContent = "Nu am putut contacta botul.";
    }
  };
})();
