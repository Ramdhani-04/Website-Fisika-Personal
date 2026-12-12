(() => {
  const keys = {
    materials: "gelombang-bunyi-material-rooms-v1",
    assessments: "gelombang-bunyi-assessment-rooms-v1",
    submissions: "gelombang-bunyi-assessment-submissions-v1",
    labSubmissions: "gelombang-bunyi-lab-submissions-v1",
    labDrafts: "gelombang-bunyi-lab-drafts-v1",
    activities: "gelombang-bunyi-activities-v1",
    accounts: "gelombang-bunyi-accounts-v1",
    session: "gelombang-bunyi-session-v1"
  };
  const objectURLs = new Map();
  let databasePromise;

  function read(key) {
    try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value : []; }
    catch { return []; }
  }
  function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function id() { return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
  function currentAccount() {
    try {
      const session = JSON.parse(sessionStorage.getItem(keys.session) || "null");
      return read(keys.accounts).find((account) => account.username === session?.username && account.role === session?.role) || null;
    } catch { return null; }
  }
  function recordActivity(kind, detail = "") {
    const account = currentAccount();
    if (!account || account.role !== "student") return;
    const items = read(keys.activities);
    items.push({ id: id(), username: account.username, studentName: `${account.firstName} ${account.lastName}`.trim(), kind, detail, timestamp: new Date().toISOString() });
    write(keys.activities, items.slice(-3000));
  }
  function openDatabase() {
    if (!globalThis.indexedDB) return Promise.reject(new Error("Penyimpanan berkas tidak tersedia di browser ini."));
    if (!databasePromise) databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open("gelombang-bunyi-files-v2", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("files");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Penyimpanan berkas gagal dibuka."));
    });
    return databasePromise;
  }
  function saveFile(file) {
    return openDatabase().then((database) => new Promise((resolve, reject) => {
      const fileId = id();
      const transaction = database.transaction("files", "readwrite");
      transaction.objectStore("files").put(file, fileId);
      transaction.oncomplete = () => resolve({ id: fileId, name: file.name || "Berkas", type: file.type || "application/octet-stream", size: file.size || 0 });
      transaction.onerror = () => reject(transaction.error || new Error("Berkas belum dapat disimpan."));
      transaction.onabort = () => reject(transaction.error || new Error("Penyimpanan berkas dibatalkan."));
    }));
  }
  function getFile(fileId) {
    return openDatabase().then((database) => new Promise((resolve, reject) => {
      const request = database.transaction("files", "readonly").objectStore("files").get(fileId);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Berkas tidak dapat dibaca."));
    }));
  }
  async function fileURL(fileId) {
    if (!fileId) return "";
    if (objectURLs.has(fileId)) return objectURLs.get(fileId);
    const file = await getFile(fileId);
    if (!file) return "";
    const url = URL.createObjectURL(file);
    objectURLs.set(fileId, url);
    return url;
  }

  window.LearningStore = { keys, read, write, id, currentAccount, recordActivity, saveFile, getFile, fileURL };
})();
