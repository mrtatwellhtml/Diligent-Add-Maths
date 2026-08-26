/* ============================================================
   Diligent Add Maths — content loader

   Publishing a topic is now: drop content/<id>.js, add one entry
   to content/index.js. Nothing else. The pages no longer carry a
   hand-maintained <script> tag per topic — this pulls the data
   files in at runtime, straight from the registry.

   topic.html loads only the topic in ?id=; revise.html and
   exam.html need the whole bank, so they load every live topic.
   ============================================================ */
(function () {
  const failed = [];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(src); };
      s.onerror = function () { reject(new Error("could not load " + src)); };
      document.head.appendChild(s);
    });
  }

  function liveIds() {
    return (window.DILIGENT_TOPICS || [])
      .filter(function (t) { return t.status === "live"; })
      .map(function (t) { return t.id; });
  }

  /* which: "url" — just the ?id= topic;  "all" — every live topic.
     A registry entry whose file is missing is recorded in .failed and
     skipped rather than taking the whole page down with it. The page
     then renders as if that topic were not published. */
  function load(which) {
    let ids;
    if (which === "url") {
      const want = new URLSearchParams(location.search).get("id");
      ids = liveIds().indexOf(want) >= 0 ? [want] : [];
    } else {
      ids = liveIds();
    }
    return Promise.all(ids.map(function (id) {
      return loadScript("content/" + id + ".js").catch(function (err) {
        failed.push(id);
        console.error("[DiligentLoader] " + err.message);
      });
    }));
  }

  /* Load the content, then start the page. `then` is a script URL or a
     function. The page script must not run before its data exists. */
  function boot(which, then) {
    return load(which).then(function () {
      return typeof then === "function" ? then() : loadScript(then);
    });
  }

  window.DiligentLoader = { load: load, boot: boot, failed: failed };
})();
