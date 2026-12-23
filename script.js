/* IzuTech events: language switch (French first, English and Japanese available) and contact form. */
(function () {
  "use strict";

  var EN = {
    "skip": "Skip to content",
    "navLabel": "Main navigation",
    "langAria": "Choose language",
    "nav.how": "How it works",
    "nav.example": "Example",
    "nav.pricing": "Pricing",
    "nav.faq": "Questions",
    "nav.cta": "Get a quote",

    "hero.kicker": "For clubs, associations, schools and companies that run events.",
    "hero.title": "Follow your sign-ups live.",
    "hero.lead": "You keep your Google Form. I connect it to a counter that updates itself on your website, so people can see the event taking shape. Your team also gets a dashboard, with no need to open the spreadsheet to see where you stand.",
    "hero.cta": "Get a free quote",
    "hero.secondary": "See a real example",
    "hero.note": "€90 per event. Set up in 2 working days.",

    "counter.aria": "Example counter",
    "counter.tag": "Sample display",
    "counter.event": "End-of-season party",
    "counter.unit": "signed up",
    "counter.barAria": "127 of 200, 64%",
    "counter.goal": "Goal: 200 people",
    "counter.adults": "Adults",
    "counter.children": "Children",

    "how.title": "How it works",
    "how.s1.t": "You send me the link to your Google Form",
    "how.s1.d": "Don’t have one yet? We create it together. People sign up as usual.",
    "how.s2.t": "I connect the counter and the dashboard",
    "how.s2.d": "Within 2 working days. The counter appears on your website, or on a page I provide if you don’t have one.",
    "how.s3.t": "You share and follow along",
    "how.s3.d": "The numbers update with every new sign-up, on computer and phone.",

    "what.title": "What you get",
    "what.w1.t": "A public counter",
    "what.w1.d": "On your website, it shows the number of sign-ups and, if you like, progress towards your goal.",
    "what.w2.t": "A dashboard for the organisers",
    "what.w2.d": "Totals by category: adults and children, age groups, teams, meals, depending on what your form asks. It opens through a link to share only with your team, and doesn’t appear in Google searches.",
    "what.w3.t": "Your data stays with you",
    "what.w3.d": "Responses stay in your Google Form, in your account. The counter and dashboard show totals only, never names.",

    "example.title": "A real example: Halloween in Carla-Bayle",
    "example.p1": "For its Halloween party in the village, the Coq Carlanais basketball club took family sign-ups through a Google Form.",
    "example.p2": "On the club’s website, a counter showed the number of sign-ups live, split into adults and children. The organisers had their own dashboard, with the number of families and children by age group, to plan sweets, activities and supervision.",
    "example.note": "The club’s website: <a href=\"https://coqcarlanais.fr/\" target=\"_blank\" rel=\"noopener\">coqcarlanais.fr</a>",

    "pricing.title": "Pricing",
    "pricing.lead": "A fixed price, no subscription. The form and the responses remain yours.",
    "pricing.p1.t": "One event",
    "pricing.p1.i1": "Live sign-up counter, with a goal if you like",
    "pricing.p1.i2": "Dashboard for the organisers",
    "pricing.p1.i3": "Connection to your Google Form, or we create the form together",
    "pricing.p1.i4": "Set up within 2 working days",
    "pricing.p1.i5": "Support until the event is over",
    "pricing.p1.unit": "per event",
    "pricing.p2.t": "Season",
    "pricing.p2.d": "For clubs and associations that run several events a year. With 6 events, that works out at about €48 each.",
    "pricing.p2.i1": "Up to 6 events over 12 months",
    "pricing.p2.i2": "The counter in your club or association’s colours",
    "pricing.p2.i3": "Support throughout the season",
    "pricing.p2.unit": "for 12 months",
    "pricing.vat": "Net prices: VAT not applicable (French tax code, art. 293 B).",
    "pricing.foot": "Need a website to present your event? See <a href=\"https://web.izutech.fr/\">my websites</a>.",

    "faq.title": "Questions",
    "faq.q0": "Google Forms already has a summary of responses. What does this change?",
    "faq.a0": "That summary is handy for you, but it isn’t made to be shown on your website. The counter shows everyone one simple number, and the dashboard gives your team the totals they need to prepare. If Google’s summary is enough for you, keep it: it’s free.",
    "faq.q5": "What about information on children?",
    "faq.a5": "Ask only for what you really need: an age group is often enough, without a date of birth. Responses stay in your Google account, and you are responsible for them. We can read through the form together before you share it.",
    "faq.q1": "Do I need to change my form?",
    "faq.a1": "No. You keep your Google Form as it is. Participants see no difference.",
    "faq.q2": "What if I don’t have a website?",
    "faq.a2": "I provide a simple page with the counter and the sign-up link, to share on social media or by message.",
    "faq.q3": "Who can see the dashboard?",
    "faq.a3": "Anyone who has the link, so share it only with your team. It doesn’t appear in Google searches and only shows totals. If you need to see names, we add protected access.",
    "faq.q4": "Does it work with tools other than Google Forms?",
    "faq.a4": "The service is built for Google Forms. For another tool, let’s talk: I’ll tell you honestly whether it’s possible.",

    "contact.title": "Planning an event?",
    "contact.lead": "Tell me which event it is, the date, and what you’d like to follow. I’ll reply within one working day.",
    "contact.or": "Would you rather talk it through?",
    "contact.call": "Book a free 30-minute call",
    "contact.tel": "By phone:",
    "contact.mail": "By email:",

    "form.name": "Your name",
    "form.email": "Your email",
    "form.org": "Club, association or company",
    "form.optional": "(optional)",
    "form.message": "Your event",
    "form.messagePh": "For example: basketball tournament on 14 June, about 150 players, we’d like to follow sign-ups by team.",
    "form.submit": "Send my request",
    "form.sending": "Sending…",
    "form.ok": "Thank you. Your request is on its way. You’ll hear from me within one working day.",
    "form.err": "Sending didn’t work. Please write to me directly at contact@izutech.fr.",
    "form.missing": "Please fill in your name, a valid email and your event.",

    "footer.where": "Sign-up counters and dashboards for your events. Pau, France.",
    "footer.ai": "Automation and custom tools for small businesses",
    "footer.web": "Websites for tradespeople and associations",
    "footer.seniors": "Tech help for seniors",
    "footer.legal": "Legal notice and privacy",

    "meta.title": "Live sign-up counter for your events · IzuTech",
    "meta.description": "Connect your Google Form to a live sign-up counter and an organisers’ dashboard. €90 per event, set up in 2 working days. Based in Pau, France."
  };

  var JA = {
    "skip": "本文へ",
    "navLabel": "メインメニュー",
    "langAria": "言語を選ぶ",
    "nav.how": "仕組み",
    "nav.example": "実例",
    "nav.pricing": "料金",
    "nav.faq": "よくある質問",
    "nav.cta": "見積を依頼",
    "hero.kicker": "イベントを開くクラブ、団体、学校、企業の方へ。",
    "hero.title": "申し込み数が、すぐわかる。",
    "hero.lead": "Google フォームはそのままお使いいただけます。自動で更新されるカウンターをサイトに取り付けるので、参加者にもイベントの盛り上がりが伝わります。主催チームには専用のダッシュボードをご用意。表計算を開かなくても状況がわかります。",
    "hero.cta": "無料見積を依頼する",
    "hero.secondary": "実例を見る",
    "hero.note": "1イベント90ユーロ。2営業日で設置します。",
    "counter.aria": "カウンターの例",
    "counter.tag": "表示例",
    "counter.event": "シーズン終了パーティー",
    "counter.unit": "人が申し込み済み",
    "counter.barAria": "200人中127人、64％",
    "counter.goal": "目標：200人",
    "counter.adults": "大人",
    "counter.children": "子ども",
    "how.title": "仕組み",
    "how.s1.t": "Google フォームのリンクを送る",
    "how.s1.d": "まだフォームがない場合は、一緒に作ります。参加者の申し込み方法はいつもと同じです。",
    "how.s2.t": "カウンターとダッシュボードをつなぐ",
    "how.s2.d": "2営業日以内に設置します。カウンターはお客様のサイトに表示します。サイトがない場合は、専用のページをご用意します。",
    "how.s3.t": "共有して、見守る",
    "how.s3.d": "新しい申し込みがあるたびに数字が更新されます。パソコンでもスマートフォンでも見られます。",
    "what.title": "ご提供するもの",
    "what.w1.t": "公開カウンター",
    "what.w1.d": "お客様のサイトに申し込み人数を表示します。ご希望があれば、目標までの進み具合も表示できます。",
    "what.w2.t": "主催者用ダッシュボード",
    "what.w2.d": "大人と子ども、年齢層、チーム、食事など、フォームの質問に応じた項目別の合計がわかります。チームだけに共有するリンクから開き、Google 検索には表示されません。",
    "what.w3.t": "データはお客様の手元に",
    "what.w3.d": "回答はお客様のアカウントの Google フォームに残ります。カウンターとダッシュボードに表示されるのは合計だけで、名前は表示されません。",
    "example.title": "実例：カルラ＝ベルのハロウィン",
    "example.p1": "バスケットボールクラブ「コック・カルラネ」は、村のハロウィンパーティーで、ご家族の申し込みを Google フォームで受け付けました。",
    "example.p2": "クラブのサイトでは、カウンターが申し込み人数を大人と子どもに分けてリアルタイムで表示しました。主催者には専用のダッシュボードがあり、家族の数と年齢層ごとの子どもの数を見ながら、お菓子、催し、見守りの人数を準備できました。",
    "example.note": "クラブのサイト（フランス語）：<a href=\"https://coqcarlanais.fr/\" target=\"_blank\" rel=\"noopener\">coqcarlanais.fr</a>",
    "pricing.title": "料金",
    "pricing.lead": "固定価格で、月額契約はありません。フォームと回答はお客様のものです。",
    "pricing.p1.t": "1イベント",
    "pricing.p1.i1": "リアルタイムの申し込みカウンター（ご希望により目標表示つき）",
    "pricing.p1.i2": "主催者用ダッシュボード",
    "pricing.p1.i3": "お使いの Google フォームとの接続、または一緒にフォームを作成",
    "pricing.p1.i4": "2営業日以内に設置",
    "pricing.p1.i5": "イベント終了までサポート",
    "pricing.p1.unit": "1イベントあたり",
    "pricing.p2.t": "シーズン",
    "pricing.p2.d": "年に何度もイベントを開くクラブや団体向け。6回開く場合、1回あたり約48ユーロになります。",
    "pricing.p2.i1": "12か月で6イベントまで",
    "pricing.p2.i2": "クラブや団体のカラーに合わせたカウンター",
    "pricing.p2.i3": "シーズンを通してサポート",
    "pricing.p2.unit": "12か月",
    "pricing.vat": "表示価格は付加価値税（TVA）非課税です（フランス一般税法典 第293条B）。",
    "pricing.foot": "イベントを紹介するサイトが必要ですか？<a href=\"https://web.izutech.fr/\">ウェブサイト制作</a>もご覧ください。",
    "faq.title": "よくある質問",
    "faq.q0": "Google フォームには回答の概要があります。何が違うのですか？",
    "faq.a0": "あの概要はご自身で見るには便利ですが、サイトに表示するためのものではありません。カウンターは誰にでもわかるひとつの数字を見せ、ダッシュボードは準備に必要な合計をチームのためにまとめます。Google の概要で足りる場合は、そのままお使いください。無料です。",
    "faq.q5": "子どもの情報はどう扱えばよいですか？",
    "faq.a5": "本当に必要なことだけを聞いてください。生年月日がなくても、年齢層だけで十分なことがよくあります。回答はお客様の Google アカウントに残り、その責任者はお客様です。公開前に、一緒にフォームを見直すこともできます。",
    "faq.q1": "フォームを変える必要はありますか？",
    "faq.a1": "いいえ。Google フォームはそのままお使いいただけます。参加者から見て変わるところはありません。",
    "faq.q2": "サイトがない場合は？",
    "faq.a2": "カウンターと申し込みリンクを載せたシンプルなページをご用意します。SNSやメッセージで共有できます。",
    "faq.q3": "ダッシュボードは誰が見られますか？",
    "faq.a3": "リンクを知っている人なら誰でも見られるので、チームだけに共有してください。Google 検索には表示されず、合計だけが表示されます。名前を見る必要がある場合は、アクセス制限を追加します。",
    "faq.q4": "Google フォーム以外のツールでも使えますか？",
    "faq.a4": "このサービスは Google フォーム用に作られています。ほかのツールについては、まずご相談ください。できるかどうかを正直にお伝えします。",
    "contact.title": "イベントを準備中ですか？",
    "contact.lead": "どんなイベントか、日にち、知りたい数字を教えてください。1営業日以内にお返事します。",
    "contact.or": "話して相談したい方は",
    "contact.call": "30分の無料相談を予約する",
    "contact.tel": "電話：",
    "contact.mail": "メール：",
    "form.name": "お名前",
    "form.email": "メールアドレス",
    "form.org": "クラブ・団体・会社名",
    "form.optional": "（任意）",
    "form.message": "イベントの内容",
    "form.messagePh": "例：6月14日のバスケットボール大会、参加者は約150人。チームごとの申し込み数を知りたい。",
    "form.submit": "送信する",
    "form.sending": "送信中…",
    "form.ok": "ありがとうございます。お問い合わせを受け付けました。1営業日以内にお返事します。",
    "form.err": "送信できませんでした。contact@izutech.fr に直接ご連絡ください。",
    "form.missing": "お名前、正しいメールアドレス、イベントの内容をご記入ください。",
    "footer.where": "イベント用の申し込みカウンターとダッシュボード。フランス・ポー。",
    "footer.ai": "中小企業のための自動化とオーダーメイドツール",
    "footer.web": "職人・団体のためのウェブサイト",
    "footer.seniors": "高齢者向けパソコン・スマホサポート",
    "footer.legal": "法的情報とプライバシー",
    "meta.title": "イベントの申し込み数をリアルタイムで表示 · IzuTech",
    "meta.description": "Google フォームを、リアルタイムの申し込みカウンターと主催者用ダッシュボードにつなぎます。1イベント90ユーロ、2営業日で設置。フランス・ポー。"
  };

  var FR_EXTRA = {
    "langAria": "Choisir la langue",
    "navLabel": "Navigation principale",
    "form.sending": "Envoi en cours…",
    "form.ok": "Merci. Votre demande est bien partie. Je vous réponds sous 24 h ouvrées.",
    "form.err": "L'envoi n'a pas fonctionné. Écrivez-moi directement à contact@izutech.fr.",
    "form.missing": "Merci d'indiquer votre nom, un email valide et votre événement."
  };

  var STORE_KEY = "izutech-events-lang";
  var FR = {};
  var current = "fr";

  function store(get, value) {
    try {
      if (get) return window.localStorage.getItem(STORE_KEY);
      window.localStorage.setItem(STORE_KEY, value);
    } catch (e) { return null; }
    return null;
  }

  // French is the page's own text; capture it once so we can switch back.
  function captureFrench() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in FR)) FR[k] = el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      FR[el.getAttribute("data-i18n-placeholder")] = el.getAttribute("placeholder");
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      FR[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt");
    });
    FR["meta.title"] = document.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) FR["meta.description"] = md.getAttribute("content");
    Object.keys(FR_EXTRA).forEach(function (k) { FR[k] = FR_EXTRA[k]; });
  }

  var LANGS = ["fr", "en", "ja"];
  function dictFor(lang) { return lang === "en" ? EN : lang === "ja" ? JA : FR; }

  // Links to the other sites (and to the legal page) open in the language being read.
  var SITES = {
    "izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "web.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "events.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "interpretation.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "play.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "seniors.izutech.fr": { fr: "/", en: "/en/", ja: "/ja/" },
    "travels.izutech.fr": { fr: "/fr/", en: "/", ja: "/ja/" },
    "inspirations.izutech.fr": { fr: "/", en: "/en.html", ja: "/ja.html" }
  };
  function localizeLinks(lang) {
    document.querySelectorAll('a[href^="https://"]').forEach(function (a) {
      var site = SITES[a.hostname];
      if (site) a.href = "https://" + a.hostname + site[lang];
    });
  }

  function t(key) {
    var dict = dictFor(current);
    return dict[key] != null ? dict[key] : (FR[key] || "");
  }

  function apply(lang) {
    current = LANGS.indexOf(lang) > -1 ? lang : "fr";
    var dict = dictFor(current);
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-placeholder")];
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-aria")];
      if (v != null) el.setAttribute("aria-label", v);
    });
    if (dict["meta.title"]) document.title = dict["meta.title"];
    var md = document.querySelector('meta[name="description"]');
    if (md && dict["meta.description"]) md.setAttribute("content", dict["meta.description"]);
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.hidden = b.getAttribute("data-lang") === current;
    });
    localizeLinks(current);
  }

  // French unless the visitor asked for another language; otherwise Japanese for Japanese devices, English for other non-French devices.
  function initialLanguage() {
    var param = null;
    try { param = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
    if (LANGS.indexOf(param) > -1) { store(false, param); return param; }
    var saved = store(true);
    if (LANGS.indexOf(saved) > -1) return saved;
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "fr"];
    var primary = String(langs[0] || "fr").toLowerCase();
    if (primary.indexOf("fr") === 0) return "fr";
    return primary.indexOf("ja") === 0 ? "ja" : "en";
  }

  function setupForm() {
    var form = document.getElementById("lead-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var submit = document.getElementById("f-submit");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      var name = form.elements.name, email = form.elements.email, task = form.elements.message;
      var bad = false;
      [name, email, task].forEach(function (f) {
        var invalid = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.setAttribute("aria-invalid", invalid ? "true" : "false");
        if (invalid) bad = true;
      });
      if (bad) { status.textContent = t("form.missing"); status.classList.add("err"); return; }

      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = t("form.sending");
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("status " + r.status);
          form.reset();
          status.textContent = t("form.ok");
          status.classList.add("ok");
        })
        .catch(function () {
          status.textContent = t("form.err");
          status.classList.add("err");
        })
        .finally(function () { submit.disabled = false; submit.textContent = label; });
    });
  }

  function init() {
    captureFrench();
    apply(initialLanguage());
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var next = b.getAttribute("data-lang");
        apply(next);
        store(false, next);
      });
    });
    setupForm();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
