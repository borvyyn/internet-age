(function () {
  const { t, L, el, url, save, load } = DD;
  const quiz = SHINDAN[DD.lang];
  const app = document.getElementById("app");
  document.title = t("shindanName");
  DD.shell("shindan");

  const saved = load("shindan:result");
  if (saved && saved.lang === DD.lang) showResult(saved.year);
  else showIntro();

  function showIntro() {
    app.replaceChildren(
      el("div", { class: "box" },
        el("h1", {}, t("shindanName")),
        el("p", { class: "meta" }, t("shindanDesc")),
        el("button", { class: "btn btn-block", onclick: () => ask(0, []) }, t("start"))
      ),
      DD.otherGames("shindan")
    );
  }

  function ask(i, years) {
    if (i >= quiz.questions.length) {
      const year = Math.round(years.reduce((a, b) => a + b, 0) / years.length);
      save("shindan:result", { year, lang: DD.lang });
      return showResult(year);
    }
    const q = quiz.questions[i];
    app.replaceChildren(
      el("div", { class: "box" },
        el("div", { class: "meta" }, `${i + 1} / ${quiz.questions.length}`),
        el("div", { class: "bar" }, el("div", { style: `width:${(i / quiz.questions.length) * 100}%` })),
        el("h2", {}, q.q),
        el("div", { class: "options" }, q.o.map(([label, y]) =>
          el("button", { class: "option", onclick: () => ask(i + 1, [...years, y]) }, label)))
      )
    );
  }

  function showResult(year) {
    const tier = quiz.tiers.find((tr) => year < tr.max) || quiz.tiers[quiz.tiers.length - 1];
    const shareText = [t("shindanShare", { y: year, title: tier.title }), DD.gameUrl("shindan"), L(SHINDAN.hashtag)].join("\n");

    app.replaceChildren(
      el("div", { class: "box center" },
        el("div", { class: "meta" }, t("shindanYear")),
        el("div", { class: "big" }, year),
        el("h2", {}, tier.title),
        el("p", {}, tier.desc),
        DD.shareButtons(shareText),
        el("div", { class: "share-preview" }, shareText),
        el("div", { class: "actions center" },
          el("button", { class: "btn btn-outline", onclick: () => { localStorage.removeItem("dd:shindan:result"); showIntro(); } }, t("retake")))
      ),
      DD.otherGames("shindan")
    );
  }
})();
