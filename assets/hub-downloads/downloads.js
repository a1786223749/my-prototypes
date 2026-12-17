(() => {
  const repository = "a1786223749/my-prototypes";
  const encodePath = path => path.split("/").map(encodeURIComponent).join("/");

  async function fetchFile(url, signal) {
    const response = await fetch(url, { credentials: "omit", signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response;
  }

  function save(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  let zipLibrary;
  function loadZipLibrary(src) {
    if (!zipLibrary) {
      zipLibrary = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => resolve(window.fflate);
        script.onerror = () => { script.remove(); reject(new Error("ZIP library unavailable")); };
        document.head.append(script);
      }).catch(error => {
        zipLibrary = undefined;
        throw error;
      });
    }
    return zipLibrary;
  }

  async function downloadPrototype(button) {
    const { prototypeFiles, prototypePrefix, siteBase, zipLibrary: libraryUrl } = button.dataset;
    const [zip, entries] = await Promise.all([
      loadZipLibrary(libraryUrl),
      Promise.all(JSON.parse(prototypeFiles).map(async path => {
        const response = await fetchFile(siteBase + encodePath(path));
        return [path.slice(prototypePrefix.length), new Uint8Array(await response.arrayBuffer())];
      }))
    ]);
    const bytes = zip.zipSync(Object.fromEntries(entries));
    save(new Blob([bytes], { type: "application/zip" }), prototypePrefix.slice(1, -1) + ".zip");
  }

  async function downloadDocument(button) {
    const { docSource, docRevision } = button.dataset;
    const path = encodePath(docSource);
    const ref = encodeURIComponent(docRevision);
    let blob;
    try {
      const response = await fetchFile("https://raw.githubusercontent.com/" + repository + "/" + ref + "/" + path, AbortSignal.timeout(5000));
      blob = await response.blob();
    } catch {
      const response = await fetchFile("https://api.github.com/repos/" + repository + "/contents/" + path + "?ref=" + ref, AbortSignal.timeout(12000));
      const file = await response.json();
      const bytes = Uint8Array.from(atob(file.content), character => character.charCodeAt(0));
      blob = new Blob([bytes], { type: "text/markdown;charset=utf-8" });
    }
    save(blob, docSource.split("/").at(-1));
  }

  for (const button of document.querySelectorAll(".doc-download")) {
    button.addEventListener("click", async () => {
      const label = button.getAttribute("title") || button.textContent;
      const contents = Array.from(button.childNodes);
      const status = button.closest(".card")?.querySelector(".doc-download-status") || document.querySelector(".doc-download-status");
      button.disabled = true;
      button.textContent = button.classList.contains("action-download") ? "…" : "正在准备…";
      status.hidden = true;
      try {
        await (button.dataset.prototypeFiles ? downloadPrototype(button) : downloadDocument(button));
      } catch {
        status.hidden = false;
        status.textContent = label + "失败，请稍后重试。";
      } finally {
        button.disabled = false;
        button.replaceChildren(...contents);
      }
    });
  }
})();
