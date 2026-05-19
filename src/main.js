import "./styles.css";

const totalPhotos = 75;
const photos = Array.from({ length: totalPhotos }, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return `/photos/photo-${id}.jpg`;
});

const letter = [
  "Ahsenim,",
  "Bugün sadece bir yaş daha büyüdüğün gün değil; senin bu hayatta olmana sevindiğim günlerden biri daha. Gülüşün evi resmen şarj ediyor, sesin en sıkıcı anı bile bir anıya çeviriyor.",
  "Sen benim en şanslı yanlarımdan birisin. Yüzüne çok söylemiyorum biliyorum ama seninle cidden gurur duyuyorum. Kalbinin iyiliği, kafanın güzelliği, enerjin ve kendin gibi kalma cesaretin çok değerli.",
  "Hayat seni nereye götürürse götürsün, ben hep arkandayım. Yorulduğunda yaslanacağın omuz, sevincini ilk paylaşacağın kişi, işler sarpa sardığında yanına koşacak abin burada.",
  "Yeni yaşın kalbin kadar güzel, hayallerin kadar büyük, gülüşün kadar parlak olsun. İyi ki doğdun, iyi ki kardeşimsin."
];

const wishes = [
  "O gülüşün hiç sönmesin.",
  "Hep hak ettiğin sevgiyle çevrili ol.",
  "Her gün sana gülecek bir sebep çıksın.",
  "Hayaller seni değil, sen hayalleri kovala."
];

const memories = [
  "Seninle gülmek favori yerim.",
  "Sen varsın diye bazı günler çok daha kolay.",
  "Bir fotoğraf, bin anı.",
  "Aile dediğim şeyin en güzel parçası sensin."
];

document.querySelector("#app").innerHTML = `
  <main class="page-shell">
    <div class="ambient" aria-hidden="true">
      <span></span><span></span><span></span><span></span><span></span>
    </div>

    <header class="topbar">
      <a class="brand" href="#hero" aria-label="Sayfanın başına dön">AHSEN</a>
      <button class="icon-button" id="shareButton" type="button" aria-label="Bu sayfayı paylaş">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.5 12.5 16 8m-8.5 8.5L16 21M18 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        </svg>
      </button>
    </header>

    <section class="hero" id="hero">
      <div class="hero-copy">
        <p class="date-mark">Bugün tamamen sana ait</p>
        <h1>İyi ki doğdun AHSEN</h1>
        <p class="hero-line">Sen benim en büyük şansımsın. Bu sayfa da o sevgiyi anlatmaya çalışan minik bir şey.</p>
        <div class="hero-actions">
          <a class="primary-action" href="#letter">Sana yazdıklarım</a>
          <button class="secondary-action" id="openGalleryButton" type="button">Fotoğraflar</button>
        </div>
      </div>

      <div class="hero-photos" aria-label="AHSEN fotoğraf kolajı">
        <button class="hero-card hero-card-main photo-button" type="button" data-photo="0">
          <img src="${photos[0]}" alt="AHSEN için doğum günü hatırası" />
        </button>
        <button class="hero-card hero-card-small hero-card-top photo-button" type="button" data-photo="1">
          <img src="${photos[1]}" alt="AHSEN albümünden fotoğraf" />
        </button>
        <button class="hero-card hero-card-small hero-card-bottom photo-button" type="button" data-photo="2">
          <img src="${photos[2]}" alt="AHSEN albümünden fotoğraf" />
        </button>
      </div>

      <a class="scroll-cue" href="#gallery" aria-label="Fotoğraf galerisine git">
        <span></span>
      </a>
    </section>

    <section class="intro-note">
      <p>Buradaki her fotoğrafın altında aslında aynı cümle yazıyor: <strong>İyi ki varsın.</strong></p>
    </section>

    <section class="letter-section" id="letter">
      <div class="section-heading">
        <span>Abinden</span>
        <h2>Sana söylemek istediğim birkaç şey var</h2>
      </div>
      <article class="letter-card">
        ${letter.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </article>
    </section>

    <section class="film-strip" aria-label="Fotoğraf şeridi">
      <div class="film-track">
        ${photos.slice(3, 15).concat(photos.slice(3, 15)).map((src, index) => `
          <button class="strip-photo photo-button" type="button" data-photo="${(index % 12) + 3}">
            <img src="${src}" alt="AHSEN anısı ${index + 1}" loading="lazy" />
          </button>
        `).join("")}
      </div>
    </section>

    <section class="wishes-section">
      <div class="wish-photo">
        <img src="${photos[15]}" alt="AHSEN için güzel bir an" loading="lazy" />
      </div>
      <div class="wishes-copy">
        <h2>Yeni yaşına dileklerim</h2>
        <div class="wish-list">
          ${wishes.map((wish) => `<p>${wish}</p>`).join("")}
        </div>
      </div>
    </section>

    <section class="gallery-section" id="gallery">
      <div class="section-heading">
        <span>Anılar</span>
        <h2>Arkadaşlarınla paylaşabileceğin minik bir albüm</h2>
      </div>
      <div class="gallery-grid">
        ${photos.map((src, index) => `
          <button class="gallery-item photo-button" type="button" data-photo="${index}">
            <img src="${src}" alt="AHSEN doğum günü albümü fotoğraf ${index + 1}" loading="${index < 8 ? "eager" : "lazy"}" />
            ${index < memories.length ? `<span>${memories[index]}</span>` : ""}
          </button>
        `).join("")}
      </div>
    </section>

    <section class="finale">
      <div class="finale-photo-stack">
        <img src="${photos[22]}" alt="AHSEN albümünden mutlu bir an" loading="lazy" />
        <img src="${photos[28]}" alt="AHSEN albümünden güzel bir hatıra" loading="lazy" />
      </div>
      <div class="finale-copy">
        <h2>İyi ki varsın.</h2>
        <p>Ne zaman bu sayfayı açsan, abinin yanında olduğunu hatırla. Yeni yaşında ne istiyorsan en güzel haliyle sana gelsin.</p>
        <button class="primary-action" id="finalShareButton" type="button">Bu hediyeyi paylaş</button>
      </div>
    </section>
  </main>

  <dialog class="lightbox" id="lightbox" aria-label="Fotoğraf görüntüleyici">
    <button class="lightbox-close" type="button" aria-label="Fotoğrafı kapat">Kapat</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Önceki fotoğraf">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
    </button>
    <img id="lightboxImage" alt="AHSEN fotoğrafı büyük görünüm" />
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Sonraki fotoğraf">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
    </button>
  </dialog>
  <div class="toast" id="toast" role="status" aria-live="polite">Link kopyalandı</div>
`;

let activePhoto = 0;
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const toast = document.querySelector("#toast");

const setActivePhoto = (index) => {
  activePhoto = (index + photos.length) % photos.length;
  lightboxImage.src = photos[activePhoto];
};

const openLightbox = (index) => {
  setActivePhoto(index);
  lightbox.showModal();
};

document.querySelectorAll(".photo-button").forEach((button) => {
  button.addEventListener("click", () => {
    openLightbox(Number(button.dataset.photo) % photos.length);
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-prev").addEventListener("click", () => setActivePhoto(activePhoto - 1));
document.querySelector(".lightbox-next").addEventListener("click", () => setActivePhoto(activePhoto + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") setActivePhoto(activePhoto - 1);
  if (event.key === "ArrowRight") setActivePhoto(activePhoto + 1);
});

const showToast = () => {
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
};

const sharePage = async () => {
  const shareData = {
    title: "İyi ki doğdun AHSEN",
    text: "Abimden bana özel bir doğum günü sayfası.",
    url: window.location.href
  };

  if (navigator.share) {
    await navigator.share(shareData);
    return;
  }

  await navigator.clipboard.writeText(window.location.href);
  showToast();
};

document.querySelector("#shareButton").addEventListener("click", sharePage);
document.querySelector("#finalShareButton").addEventListener("click", sharePage);
document.querySelector("#openGalleryButton").addEventListener("click", () => {
  document.querySelector("#gallery").scrollIntoView({ behavior: "smooth" });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll("section, .gallery-item, .wish-photo, .finale-photo-stack img").forEach((item) => observer.observe(item));
