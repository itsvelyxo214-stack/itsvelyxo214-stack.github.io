(function () {
  "use strict";

  // ===== SETTINGS =====
  // Paste the Telegram group link between the quotes, e.g. "https://t.me/yourgroup".
  // While it is empty, the Telegram buttons stay hidden.
  var TELEGRAM_URL = "https://t.me/velyxo_alpha";
  var X_HANDLE = "Its_velyxo";

  var TOOLS = [
    { id: "quit-porn-freedom", name: "Quit Porn Freedom", maker: "Featured Pick", category: "Featured", price: "Free", url: "https://quit-porn-freedom.vercel.app", pick: true,
      summary: "Free interactive web app to break bad habits, track streaks, and stay focused.",
      about: "Featured pick on Velyxo. Open the app to start tracking your progress and building daily discipline." },
    { id: "chatgpt", name: "ChatGPT", maker: "OpenAI", category: "Chat", price: "Freemium", url: "https://chatgpt.com", pick: true,
      summary: "OpenAI's assistant for writing, coding, images and everyday questions.",
      about: "A general-purpose AI assistant. The free plan covers everyday chat, and paid plans add higher limits and newer models." },
    { id: "claude", name: "Claude", maker: "Anthropic", category: "Chat", price: "Freemium", url: "https://claude.ai",
      summary: "Strong at long documents, careful writing and code.",
      about: "Anthropic's assistant, popular for working through long files, drafting and programming. Free tier with paid upgrades." },
    { id: "gemini", name: "Gemini", maker: "Google", category: "Chat", price: "Freemium", url: "https://gemini.google.com",
      summary: "Google's assistant, handy if you already live in Gmail, Docs and Drive.",
      about: "Google's AI assistant with text, image and file support, connected to Google apps." },
    { id: "grok", name: "Grok", maker: "xAI", category: "Chat", price: "Freemium", url: "https://grok.com",
      summary: "xAI's assistant with live knowledge of what's happening on X.",
      about: "Good for quick takes on trending topics, research and image generation." },
    { id: "ai-studio", name: "Google AI Studio", maker: "Google", category: "Chat", price: "Free", url: "https://aistudio.google.com", pick: true,
      summary: "Free playground for Gemini models, with file uploads and API keys.",
      about: "A browser workspace for trying Gemini models with prompts, images, audio and documents. Also where developers create Gemini API keys." },
    { id: "perplexity", name: "Perplexity", maker: "Perplexity", category: "Chat", price: "Freemium", url: "https://www.perplexity.ai",
      summary: "Answers questions with sources you can check.",
      about: "An AI search engine that cites the pages it used, useful for quick research." },
    { id: "copilot", name: "Microsoft Copilot", maker: "Microsoft", category: "Chat", price: "Freemium", url: "https://copilot.microsoft.com",
      summary: "Microsoft's assistant for chat, writing and image generation.",
      about: "Built into Windows, Edge and Microsoft 365, and also available on the web." },
    { id: "duck-ai", name: "Duck.ai", maker: "DuckDuckGo", category: "Chat", price: "Free", url: "https://duck.ai",
      summary: "Free, private AI chat with no account needed.",
      about: "DuckDuckGo's chat that lets you try popular models without signing in." },

    { id: "ideogram", name: "Ideogram", maker: "Ideogram", category: "Images", price: "Freemium", url: "https://ideogram.ai",
      summary: "Image generation that is good at putting readable text in pictures.",
      about: "Useful for posters, logos and thumbnails where the words need to come out right." },
    { id: "flux", name: "FLUX.1 schnell", maker: "Black Forest Labs", category: "Images", price: "Free", url: "https://huggingface.co/spaces/black-forest-labs/FLUX.1-schnell", pick: true,
      summary: "Free, fast image generation you can try right in the browser.",
      about: "An open model hosted on Hugging Face Spaces. Type a prompt and get an image without installing anything." },
    { id: "leonardo", name: "Leonardo AI", maker: "Leonardo", category: "Images", price: "Freemium", url: "https://leonardo.ai",
      summary: "Image generation with daily free credits and lots of styles.",
      about: "Popular with game artists and designers for consistent styles and edits." },
    { id: "midjourney", name: "Midjourney", maker: "Midjourney", category: "Images", price: "Check site", url: "https://www.midjourney.com",
      summary: "Known for polished, artistic images.",
      about: "A paid image generator with a strong visual style, used on the web or through Discord." },
    { id: "perchance", name: "Perchance AI Image Generator", maker: "Perchance", category: "Images", price: "Free", url: "https://perchance.org/ai-text-to-image-generator",
      summary: "Free image generation with no sign-up.",
      about: "Simple and quick for trying ideas without an account." },

    { id: "runway", name: "Runway", maker: "Runway", category: "Video", price: "Freemium", url: "https://runwayml.com",
      summary: "Text-to-video and image-to-video with editing tools built in.",
      about: "A creative suite for generating and editing video clips." },
    { id: "kling", name: "Kling AI", maker: "Kuaishou", category: "Video", price: "Freemium", url: "https://kling.ai", pick: true,
      summary: "Realistic motion from text or a still image.",
      about: "Often used for turning a photo into a short moving clip." },
    { id: "pika", name: "Pika", maker: "Pika", category: "Video", price: "Freemium", url: "https://pika.art",
      summary: "Fun, quick video clips and effects from prompts.",
      about: "Good for short social clips and playful effects." },
    { id: "luma", name: "Luma Dream Machine", maker: "Luma AI", category: "Video", price: "Freemium", url: "https://lumalabs.ai/dream-machine",
      summary: "Cinematic video generation from text or images.",
      about: "Generates short clips with camera motion and realistic lighting." },

    { id: "elevenlabs", name: "ElevenLabs", maker: "ElevenLabs", category: "Voice & Music", price: "Freemium", url: "https://elevenlabs.io", pick: true,
      summary: "Natural text-to-speech, voice cloning and dubbing.",
      about: "Widely used for voiceovers in videos, with many voices and languages." },
    { id: "suno", name: "Suno", maker: "Suno", category: "Voice & Music", price: "Freemium", url: "https://suno.com",
      summary: "Make full songs with vocals from a short description.",
      about: "Describe a style and topic, and get a song with lyrics and vocals." },

    { id: "capcut", name: "CapCut", maker: "ByteDance", category: "Creators & Design", price: "Freemium", url: "https://www.capcut.com",
      summary: "Easy video editing with auto captions and AI effects.",
      about: "A go-to editor for short-form videos on phone and desktop." },
    { id: "canva", name: "Canva", maker: "Canva", category: "Creators & Design", price: "Freemium", url: "https://www.canva.com",
      summary: "Templates and AI tools for posts, banners and presentations.",
      about: "Drag-and-drop design with a large template library." },
    { id: "gamma", name: "Gamma", maker: "Gamma", category: "Creators & Design", price: "Freemium", url: "https://gamma.app",
      summary: "Turn a prompt into a slide deck, doc or simple website.",
      about: "Generates a designed presentation you can edit and export." },
    { id: "napkin", name: "Napkin", maker: "Napkin AI", category: "Creators & Design", price: "Freemium", url: "https://www.napkin.ai",
      summary: "Turns text into diagrams and visuals.",
      about: "Paste notes and get charts, flows and illustrations to explain them." },

    { id: "notebooklm", name: "NotebookLM", maker: "Google", category: "Research & Docs", price: "Free", url: "https://notebooklm.google", pick: true,
      summary: "Upload your documents and ask questions, or turn them into audio overviews.",
      about: "A research notebook that answers from the sources you add, with citations." },
    { id: "elicit", name: "Elicit", maker: "Elicit", category: "Research & Docs", price: "Freemium", url: "https://elicit.com",
      summary: "Find and summarize research papers faster.",
      about: "Searches academic literature and pulls out key findings into tables." },

    { id: "openrouter", name: "OpenRouter", maker: "OpenRouter", category: "APIs & Models", price: "Freemium", url: "https://openrouter.ai/models",
      summary: "One API key for many AI models, including free ones.",
      about: "Lets developers switch between models from different providers through one API." },
    { id: "huggingface", name: "Hugging Face", maker: "Hugging Face", category: "APIs & Models", price: "Free", url: "https://huggingface.co",
      summary: "Open models, datasets and free demo apps.",
      about: "The main hub for open-source AI models and community Spaces you can try in the browser." },
    { id: "ollama", name: "Ollama", maker: "Ollama", category: "APIs & Models", price: "Free", url: "https://ollama.com",
      summary: "Run open AI models locally on your own computer.",
      about: "Download and chat with open models offline on Mac, Windows or Linux." }
  ];

  var CATEGORIES = ["Featured", "Chat", "Images", "Video", "Voice & Music", "Creators & Design", "Research & Docs", "APIs & Models"];
  var PRICES = ["All", "Free", "Freemium"];
  var state = { q: "", category: "All", price: "All" };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } }

  // Telegram links
  if (TELEGRAM_URL) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-tg]"), function (a) { a.href = TELEGRAM_URL; a.hidden = false; });
  }

  // Gate (Step 1: Follow X -> Step 2: Join Telegram -> Step 3: Open Directory)
  if (location.search.indexOf("unlocked=1") !== -1) { try { localStorage.setItem("velyxo_gate_unlocked_v2", "1"); localStorage.setItem("velyxo_unlocked", "1"); } catch (e) {} document.documentElement.classList.add("is-unlocked"); }
  var gate = $("gate"), followBtn = $("follow-btn"), tgBtn = $("tg-btn"), unlockBtn = $("unlock-btn"), status = $("gate-status");
  var followed = false, joinedTg = false;
  followBtn.addEventListener("click", function () {
    if (followed) return;
    followed = true;
    status.hidden = false;
    status.textContent = "Checking Step 1...";
    setTimeout(function () {
      followBtn.className = "btn btn-ghost";
      followBtn.textContent = "1. Followed @Its_velyxo ✓";
      tgBtn.className = "btn btn-primary";
      tgBtn.removeAttribute("aria-disabled");
      tgBtn.style.opacity = "";
      tgBtn.style.pointerEvents = "";
      status.textContent = "Step 2: Join the Telegram group to unlock.";
    }, 1800);
  });
  tgBtn.addEventListener("click", function (e) {
    if (!followed) { e.preventDefault(); return; }
    if (joinedTg) return;
    joinedTg = true;
    status.hidden = false;
    status.textContent = "Checking Step 2...";
    setTimeout(function () {
      tgBtn.className = "btn btn-ghost";
      tgBtn.textContent = "2. Joined Telegram ✓";
      unlockBtn.disabled = false;
      unlockBtn.className = "btn btn-primary";
      status.textContent = "Unlocked! Tap Step 3 to open the directory.";
    }, 1800);
  });
  unlockBtn.addEventListener("click", function () {
    if (unlockBtn.disabled) return;
    document.documentElement.classList.add("is-unlocked");
    window.scrollTo(0, 0);
    $("main").focus({ preventScroll: true });
  });

  // Filters
  function chip(label, pressed, attr, value, extra) {
    return '<button type="button" class="chip" aria-pressed="' + pressed + '" data-' + attr + '="' + esc(value) + '">' + esc(label) + (extra || "") + "</button>";
  }
  function renderChips() {
    var all = ["All"].concat(CATEGORIES);
    $("cats").innerHTML = all.map(function (c) {
      var n = c === "All" ? TOOLS.length : TOOLS.filter(function (t) { return t.category === c; }).length;
      return chip(c === "All" ? "All tools" : c, state.category === c, "cat", c, ' <span style="opacity:.6">' + n + "</span>");
    }).join("");
    $("prices").innerHTML = PRICES.map(function (p) { return chip(p === "All" ? "Any price" : p, state.price === p, "price", p); }).join("");
  }

  function matches(t) {
    if (state.category !== "All" && t.category !== state.category) return false;
    if (state.price !== "All" && t.price !== state.price) return false;
    if (state.q) {
      var hay = (t.name + " " + t.maker + " " + t.category + " " + t.summary + " " + t.price).toLowerCase();
      var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  function card(t) {
    return '<article class="card">' +
      '<div class="card-top"><span>' + esc(t.category) + '</span>' +
      (t.pick ? '<span class="pick">Velyxo pick</span>' : "") +
      '<span class="tag' + (t.price === "Free" ? " free" : "") + '">' + esc(t.price) + "</span></div>" +
      '<h3><button type="button" data-open="' + esc(t.id) + '">' + esc(t.name) + "</button></h3>" +
      '<p class="summary">' + esc(t.summary) + "</p>" +
      '<a class="visit" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">Visit ' + esc(host(t.url)) + " ↗</a>" +
      "</article>";
  }

  function render() {
    var list = TOOLS.filter(matches);
    $("count").textContent = list.length + (list.length === 1 ? " tool" : " tools");
    if (!list.length) { $("results").innerHTML = '<p class="empty">No tools match. Try another word or filter.</p>'; return; }
    var cats = state.category === "All" ? CATEGORIES : [state.category];
    $("results").innerHTML = cats.map(function (c) {
      var items = list.filter(function (t) { return t.category === c; });
      if (!items.length) return "";
      return '<div class="group"><h2>' + esc(c) + " <span>" + items.length + '</span></h2><div class="grid">' + items.map(card).join("") + "</div></div>";
    }).join("");
  }

  $("search").addEventListener("input", function (e) { state.q = e.target.value.trim(); render(); });
  $("cats").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    state.category = b.getAttribute("data-cat"); renderChips(); render();
  });
  $("prices").addEventListener("click", function (e) {
    var b = e.target.closest("[data-price]"); if (!b) return;
    state.price = b.getAttribute("data-price"); renderChips(); render();
  });

  // Detail modal
  var modal = $("modal"), modalCard = $("modal-card"), lastFocus = null;
  function openModal(id) {
    var t = TOOLS.filter(function (x) { return x.id === id; })[0]; if (!t) return;
    lastFocus = document.activeElement;
    modalCard.innerHTML = '<button type="button" class="modal-close" data-close aria-label="Close">✕</button>' +
      '<p class="meta">' + esc(t.category) + " · " + esc(t.maker) + (t.pick ? ' · <span class="pick">Velyxo pick</span>' : "") + "</p>" +
      '<h3 id="modal-title">' + esc(t.name) + "</h3>" +
      '<span class="tag' + (t.price === "Free" ? " free" : "") + '">' + esc(t.price) + "</span>" +
      '<p class="about">' + esc(t.about) + "</p>" +
      '<a class="btn btn-light" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">Open ' + esc(host(t.url)) + " ↗</a>";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCard.querySelector(".modal-close").focus();
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("results").addEventListener("click", function (e) {
    var b = e.target.closest("[data-open]"); if (b) openModal(b.getAttribute("data-open"));
  });
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  renderChips();
  render();
})();
