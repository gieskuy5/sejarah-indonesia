/**
 * Edukasi Interaktif — Sejarah Indonesia
 * Main Application Script
 */

// ============================================
// DATA
// ============================================

var eraData = {
    prasejarah: {
        title: "Era Prasejarah",
        content: [
            '<h3>Era Prasejarah (1.5 Juta SM – 3000 SM)</h3>',
            '<p>Era prasejarah Indonesia dimulai dengan ditemukannya fosil manusia purba di berbagai wilayah Nusantara.</p>',
            '<ul>',
            '<li><strong>Homo Erectus</strong> — Ditemukan oleh Eugene Dubois di Trinil, Jawa Tengah (1891). Dikenal sebagai Pithecanthropus Erectus.</li>',
            '<li><strong>Meganthropus Paleojavanicus</strong> — Ditemukan di Sangiran oleh Von Koenigswald, manusia purba tertua di Indonesia.</li>',
            '<li><strong>Homo Sapiens</strong> — Manusia modern pertama di Nusantara, ditemukan di Gua Niah (Kalimantan) dan Wajak (Jawa Timur).</li>',
            '</ul>',
            '<p>Peninggalan budaya meliputi kapak genggam, kapak perimbas, alat-alat obsidian, dan lukisan gua di Sulawesi yang berusia 45.000 tahun — tertua di dunia.</p>'
        ].join('')
    },
    "hindu-buddha": {
        title: "Era Hindu-Buddha",
        content: [
            '<h3>Era Hindu-Buddha (Abad 4 – 15 M)</h3>',
            '<p>Pengaruh Hindu-Buddha masuk ke Nusantara melalui jalur perdagangan maritim dari India.</p>',
            '<ul>',
            '<li><strong>Kerajaan Kutai</strong> (abad 4) — Kerajaan Hindu tertua di Indonesia, Kalimantan Timur.</li>',
            '<li><strong>Kerajaan Sriwijaya</strong> (abad 7-13) — Kerajaan maritim Buddha terbesar di Asia Tenggara, berpusat di Palembang.</li>',
            '<li><strong>Kerajaan Majapahit</strong> (1293-1527) — Kerajaan Hindu terbesar, menyatukan hampir seluruh Nusantara di bawah Gajah Mada.</li>',
            '<li><strong>Candi Borobudur</strong> (abad 9) — Candi Buddha terbesar di dunia, dibangun Dinasti Syailendra.</li>',
            '<li><strong>Candi Prambanan</strong> (abad 9) — Kompleks candi Hindu terbesar di Indonesia.</li>',
            '</ul>',
            '<p>Sumpah Palapa oleh Gajah Mada menjadi simbol persatuan Nusantara yang menginspirasi semangat nasionalisme Indonesia.</p>'
        ].join('')
    },
    islam: {
        title: "Era Kerajaan Islam",
        content: [
            '<h3>Era Kerajaan Islam (Abad 13 – 16 M)</h3>',
            '<p>Islam masuk ke Nusantara melalui pedagang Gujarat, Persia, dan Arab melalui jalur perdagangan rempah-rempah.</p>',
            '<ul>',
            '<li><strong>Kesultanan Samudera Pasai</strong> (1267) — Kerajaan Islam pertama di Nusantara, Aceh.</li>',
            '<li><strong>Kesultanan Demak</strong> (1475-1554) — Kerajaan Islam pertama di Jawa, didirikan Raden Patah.</li>',
            '<li><strong>Kesultanan Mataram Islam</strong> — Kerajaan Islam terbesar di Jawa, berpusat di Yogyakarta.</li>',
            '<li><strong>Wali Songo</strong> — Sembilan wali penyebar Islam di Jawa melalui pendekatan budaya dan seni.</li>',
            '<li><strong>Kesultanan Ternate & Tidore</strong> — Pusat perdagangan rempah di Maluku.</li>',
            '</ul>',
            '<p>Penyebaran Islam di Nusantara bersifat damai melalui perdagangan, perkawinan, dan dakwah kultural.</p>'
        ].join('')
    },
    kolonial: {
        title: "Era Kolonial",
        content: [
            '<h3>Era Kolonial (1602 – 1945)</h3>',
            '<p>Bangsa Eropa datang ke Nusantara untuk menguasai perdagangan rempah-rempah.</p>',
            '<ul>',
            '<li><strong>VOC</strong> (1602-1799) — Kongsi dagang Belanda yang memonopoli perdagangan rempah.</li>',
            '<li><strong>Pemerintahan Hindia Belanda</strong> (1800-1942) — Sistem tanam paksa (cultuurstelsel) dan politik etis.</li>',
            '<li><strong>Perang Diponegoro</strong> (1825-1830) — Perlawanan terbesar terhadap Belanda di Jawa.</li>',
            '<li><strong>Pendudukan Jepang</strong> (1942-1945) — Romusha dan pembentukan BPUPKI/PPKI.</li>',
            '<li><strong>Pergerakan Nasional</strong> — Budi Utomo (1908), Sumpah Pemuda (1928), hingga proklamasi.</li>',
            '</ul>',
            '<p>Penjajahan selama 3.5 abad membentuk kesadaran nasional dan semangat persatuan bangsa Indonesia.</p>'
        ].join('')
    },
    kemerdekaan: {
        title: "Proklamasi Kemerdekaan",
        content: [
            '<h3>Proklamasi Kemerdekaan (17 Agustus 1945)</h3>',
            '<p>Kemerdekaan Indonesia diproklamasikan oleh Soekarno-Hatta atas nama bangsa Indonesia.</p>',
            '<ul>',
            '<li><strong>Peristiwa Rengasdengklok</strong> (16 Agustus 1945) — Pemuda mendesak Soekarno-Hatta segera memproklamasikan kemerdekaan.</li>',
            '<li><strong>Perumusan Teks</strong> — Teks proklamasi dirumuskan di rumah Laksamana Maeda, Jakarta.</li>',
            '<li><strong>Pembacaan Proklamasi</strong> — Dibacakan pukul 10.00 WIB di Jalan Pegangsaan Timur 56, Jakarta.</li>',
            '<li><strong>Penyebaran Berita</strong> — Radio dan selebaran menyebarkan kabar kemerdekaan ke seluruh Nusantara.</li>',
            '</ul>',
            '<p>Setelah proklamasi, Indonesia harus mempertahankan kemerdekaan melalui diplomasi dan perjuangan bersenjata hingga pengakuan kedaulatan 27 Desember 1949.</p>'
        ].join('')
    },
    modern: {
        title: "Era Modern",
        content: [
            '<h3>Era Modern (1945 – Sekarang)</h3>',
            '<p>Perjalanan Indonesia pasca kemerdekaan melalui berbagai fase pembangunan.</p>',
            '<ul>',
            '<li><strong>Orde Lama</strong> (1945-1966) — Masa pemerintahan Soekarno, demokrasi terpimpin, konfrontasi Malaysia.</li>',
            '<li><strong>Orde Baru</strong> (1966-1998) — Pemerintahan Soeharto, pembangunan ekonomi, Repelita, namun otoriter.</li>',
            '<li><strong>Reformasi</strong> (1998) — Jatuhnya Soeharto, demokratisasi, desentralisasi, kebebasan pers.</li>',
            '<li><strong>Era Digital</strong> (2000-sekarang) — Indonesia sebagai ekonomi digital terbesar di Asia Tenggara.</li>',
            '</ul>',
            '<p>Indonesia kini adalah negara demokrasi terbesar ketiga di dunia dengan populasi 280 juta jiwa dan keberagaman budaya yang luar biasa.</p>'
        ].join('')
    }
};

var kuisData = [
    {
        question: "Siapakah yang menemukan fosil manusia purba di Trinil?",
        options: ["Thomas Stamford Raffles", "Eugene Dubois", "Alfred Wallace", "G.H.R. von Koenigswald"],
        answer: 1,
        explanation: "Eugene Dubois menemukan fosil Pithecanthropus Erectus di Trinil, Jawa Tengah pada tahun 1891."
    },
    {
        question: "Kerajaan maritim Buddha terbesar di Asia Tenggara adalah?",
        options: ["Majapahit", "Mataram Kuno", "Sriwijaya", "Kutai"],
        answer: 2,
        explanation: "Kerajaan Sriwijaya (abad 7-13) berpusat di Palembang merupakan kerajaan maritim Buddha terbesar di Asia Tenggara."
    },
    {
        question: "Siapa yang mengucapkan Sumpah Palapa?",
        options: ["Hayam Wuruk", "Gajah Mada", "Raden Wijaya", "Tribhuwana Tunggadewi"],
        answer: 1,
        explanation: "Gajah Mada, Mahapatih Majapahit, mengucapkan Sumpah Palapa untuk menyatukan seluruh Nusantara."
    },
    {
        question: "Kapan Sumpah Pemuda diikrarkan?",
        options: ["28 Oktober 1926", "28 Oktober 1928", "17 Agustus 1945", "20 Mei 1908"],
        answer: 1,
        explanation: "Sumpah Pemuda diikrarkan pada 28 Oktober 1928 dalam Kongres Pemuda II di Jakarta."
    },
    {
        question: "Di mana teks proklamasi kemerdekaan Indonesia dirumuskan?",
        options: ["Istana Merdeka", "Rumah Laksamana Maeda", "Rengasdengklok", "Gedung Pegangsaan Timur 56"],
        answer: 1,
        explanation: "Teks proklamasi dirumuskan di rumah Laksamana Tadashi Maeda di Jalan Imam Bonjol No. 1, Jakarta pada malam 16 Agustus 1945."
    }
];

var artefakData = {
    candi: {
        title: "Candi Borobudur",
        desc: "Candi Buddha terbesar di dunia, dibangun pada abad ke-9 oleh Dinasti Syailendra. Terletak di Magelang, Jawa Tengah. Memiliki 2.672 panel relief dan 504 arca Buddha.",
        sketchfab: "84525b2dc4094057ab33e026eb961371",
        credit: "giga",
        creditUrl: "https://sketchfab.com/gits3d"
    },
    keris: {
        title: "Keris Surakarta",
        desc: "Senjata tradisional berlekuk (luk) yang merupakan simbol kehormatan dan kekuatan spiritual. Diakui UNESCO sebagai Warisan Budaya Tak Benda sejak 2005.",
        sketchfab: "8ff76ed3edbf4071a0ca2043c84ba225",
        credit: "Keris Surakarta",
        creditUrl: "https://sketchfab.com/3d-models/keris-surakarta-8ff76ed3edbf4071a0ca2043c84ba225"
    },
    gong: {
        title: "Gong Gamelan",
        desc: "Instrumen perkusi perunggu dalam ansambel gamelan Jawa dan Bali. Gamelan diakui UNESCO sebagai Warisan Budaya Tak Benda Indonesia sejak 2014.",
        sketchfab: "1358a77f33ce4a348e4f055890b36484",
        credit: "Gong Gamelan",
        creditUrl: "https://sketchfab.com/3d-models/gong-1358a77f33ce4a348e4f055890b36484"
    },
    wayang: {
        title: "Wayang Golek Arjuna",
        desc: "Seni pertunjukan boneka kayu dari Jawa Barat. Arjuna adalah salah satu tokoh pewayangan paling populer dari epik Mahabharata. Warisan UNESCO sejak 2003.",
        sketchfab: "3043564cc38b49aa8b08a61ce68dd61a",
        credit: "Wayang Golek Arjuna",
        creditUrl: "https://sketchfab.com/3d-models/arjuna-wayang-golek-theatre-puppet-3043564cc38b49aa8b08a61ce68dd61a"
    }
};


// ============================================
// SKETCHFAB 3D VIEWER
// ============================================

var currentModel = "candi";

function loadArtefak(type) {
    var data = artefakData[type];
    if (!data) return;
    currentModel = type;

    var frame = document.getElementById("sketchfab-frame");
    if (frame && data.sketchfab) {
        frame.src = "https://sketchfab.com/models/" + data.sketchfab +
            "/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_watermark=0&dnt=1";
        frame.title = data.title;
    }

    document.getElementById("artefak-title").textContent = data.title;
    document.getElementById("artefak-desc").textContent = data.desc;

    var creditEl = document.querySelector(".artefak-credit small");
    if (creditEl && data.credit) {
        creditEl.innerHTML = 'Model 3D oleh <a href="' + data.creditUrl + '" target="_blank">' +
            data.credit + '</a> &middot; <a href="https://sketchfab.com" target="_blank">Sketchfab</a> &middot; CC Attribution';
    }
}


// ============================================
// TIMELINE SCROLL ANIMATION
// ============================================

function initScrollAnimations() {
    var items = document.querySelectorAll(".timeline-item");
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    items.forEach(function (item) {
        observer.observe(item);
    });
}


// ============================================
// MODAL
// ============================================

function showDetail(era) {
    var data = eraData[era];
    if (!data) return;
    document.getElementById("modal-body").innerHTML = data.content;
    document.getElementById("detail-modal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("detail-modal").classList.remove("active");
    document.body.style.overflow = "";
}

// Close on outside click
document.addEventListener("click", function (e) {
    if (e.target === document.getElementById("detail-modal")) {
        closeModal();
    }
});

// Close on Escape
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
});


// ============================================
// KUIS
// ============================================

var currentQuestion = 0;
var score = 0;
var answered = false;

function loadQuestion() {
    if (currentQuestion >= kuisData.length) {
        showScore();
        return;
    }

    var q = kuisData[currentQuestion];
    var letters = ["A", "B", "C", "D"];
    var optionsHTML = "";

    document.getElementById("kuis-question").textContent = q.question;

    for (var i = 0; i < q.options.length; i++) {
        optionsHTML += '<button class="option-btn" onclick="checkAnswer(' + i + ')">' +
            letters[i] + ". " + q.options[i] + "</button>";
    }

    document.getElementById("kuis-options").innerHTML = optionsHTML;

    var feedback = document.getElementById("kuis-feedback");
    feedback.className = "kuis-feedback";
    feedback.style.display = "none";

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / kuisData.length * 100) + "%";
    document.getElementById("progress-text").textContent =
        "Soal " + (currentQuestion + 1) + " / " + kuisData.length;

    answered = false;
}

function checkAnswer(index) {
    if (answered) return;
    answered = true;

    var q = kuisData[currentQuestion];
    var buttons = document.querySelectorAll(".option-btn");
    var feedback = document.getElementById("kuis-feedback");

    buttons.forEach(function (btn, i) {
        btn.disabled = true;
        if (i === q.answer) {
            btn.classList.add("correct");
        } else if (i === index && index !== q.answer) {
            btn.classList.add("wrong");
        }
    });

    if (index === q.answer) {
        score++;
        feedback.className = "kuis-feedback show correct";
        feedback.textContent = "✓ Benar! " + q.explanation;
    } else {
        feedback.className = "kuis-feedback show wrong";
        feedback.textContent = "✗ Salah. " + q.explanation;
    }
    feedback.style.display = "block";

    setTimeout(function () {
        currentQuestion++;
        loadQuestion();
    }, 2500);
}

function showScore() {
    document.getElementById("kuis-card").style.display = "none";
    document.getElementById("kuis-score").style.display = "block";
    document.getElementById("score-value").textContent = score;

    var msg = "";
    if (score === 5) msg = "Sempurna! Kamu sangat menguasai sejarah Indonesia!";
    else if (score >= 3) msg = "Bagus! Pengetahuanmu cukup baik.";
    else msg = "Terus belajar! Baca kembali materi di atas.";

    document.getElementById("score-message").textContent = msg;
}

function resetKuis() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("kuis-card").style.display = "block";
    document.getElementById("kuis-score").style.display = "none";
    loadQuestion();
}


// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
    var links = document.querySelectorAll(".nav-link");
    var sections = document.querySelectorAll("section, #hero");
    var navbar = document.getElementById("navbar");

    window.addEventListener("scroll", function () {
        var current = "";

        sections.forEach(function (section) {
            if (window.pageYOffset >= section.offsetTop - 100) {
                current = section.getAttribute("id");
            }
        });

        links.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });

        if (navbar) {
            navbar.classList.toggle("scrolled", window.pageYOffset > 50);
        }
    });
}


// ============================================
// ARTEFAK BUTTONS
// ============================================

function initArtefakButtons() {
    var buttons = document.querySelectorAll(".artefak-btn");

    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            buttons.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            loadArtefak(btn.getAttribute("data-model"));
        });
    });
}


// ============================================
// HAMBURGER MENU
// ============================================

function initHamburger() {
    var btn = document.getElementById("hamburger");
    var links = document.querySelector(".nav-links");
    if (!btn || !links) return;

    btn.addEventListener("click", function () {
        btn.classList.toggle("active");
        links.classList.toggle("open");
    });

    links.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", function () {
            btn.classList.remove("active");
            links.classList.remove("open");
        });
    });
}


// ============================================
// INIT
// ============================================

window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loading-screen").classList.add("hidden");
    }, 1000);

    initScrollAnimations();
    initNavigation();
    initArtefakButtons();
    initHamburger();
    loadQuestion();
});
