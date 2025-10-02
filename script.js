/* script.js
   - Menyediakan data CV (edit di sini jika perlu)
   - Mengisi konten di tiap halaman (jika elemen ditemukan)
   - Menangani transisi halaman (animasi slide) ketika klik link internal
*/

const cvData = {
  name: "Futia Azka Ramadhani Wafa",
  phone: "+62 82121064509",
  email: "azkafutia@gmail.com",
  linkedin: "https://www.linkedin.com/in/futiaazka/",
  headline: "IT Student | Data Enthusiast",
  about: "Saya adalah mahasiswa Teknik Informatika dengan minat pada pengembangan teknologi digital. Saya terbiasa bekerja secara terstruktur, memiliki kemampuan belajar mandiri, serta terbuka terhadap berbagai bidang dalam dunia teknologi informasi. Dengan pengetahuan dasar dalam pemrograman, pengolahan data, dan alat bantu digital, saya siap berkontribusi pada berbagai proyek teknis maupun non-teknis yang menuntut ketelitian dan tanggung jawab.",
  education: [
    { institution: "STMIK MARDIRA INDONESIA", degree: "S1 Teknik Informatika", period: "Sep 2022 - Sekarang", note: "IPK: 3.79" },
    { institution: "SMK ANGKASA 2 MARGAHAYU", degree: "Otomatisasi dan Tata Kelola Perkantoran (OTKP)", period: "Jul 2019 - Jun 2022" }
  ],
  experience: [
    { title: "Studi Independen — BISA AI Academy (Data Science)", role: "Business Development (proyek capstone AEROSITE)", period: "Sep 2024 - Des 2024", details: "Mengikuti pelatihan intensif Data Science; bertanggung jawab menyusun rencana bisnis, analisis kebutuhan pengguna, dan penyampaian nilai produk." },
    { title: "PKL - Kedaruratan & Logistik (BPBD Kab. Bandung)", role: "Administrasi & Dokumentasi", period: "Jul 2021 - Sep 2021", details: "Membantu rekap data bencana, pencatatan inventaris gudang, serta dokumentasi administrasi untuk mendukung operasional dan pelaporan logistik." }
  ],
  certifications: [
    { title: "BISA AI Academy – Data Science", link: "http://bit.ly/4exFth7", period: "Sep 2024 - Des 2024" },
    { title: "Revou Minicourse — Introduction to Data Analytics", link: "http://bit.ly/4aXYRAH", period: "Mei 2024 - Jun 2024" },
    { title: "Myskill — Data Science & Data Analysis", link: "http://bit.ly/3X49qyM", period: "Mei 2024 - Jun 2024" },
    { title: "English For Everyone (EFE) — Adult Level 1", link: "http://bit.ly/3wWvRv6", period: "Des 2023 - Jan 2024" }
  ],
  skills: {
    languages: ["Bahasa Indonesia (Native)", "Bahasa Inggris (Intermediate)"],
    tools: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint", "Looker Studio", "Visual Studio Code", "Apache Netbeans", "Google Colab"],
    programming: ["HTML", "CSS", "PHP", "Java", "Python"]
  },
  projects: [
    { title: "AEROSITE — Analyze and Predict", desc: "Proyek capstone tim untuk memprediksi kepuasan pelanggan penerbangan", link: "https://bisa.ai/portofolio/detail/NjU0NA" },
    { title: "Analisis Data Automobile Menggunakan Excel", desc: "Visualisasi dan analisis statistik pada data kendaraan menggunakan Microsoft Excel.", link: "https://bisa.ai/portofolio/detail/NTUwOA" },
    { title: "Exploring Netflix Data: Content Types and Release", desc: "Analisis eksploratif terhadap jenis konten dan pola rilis dari platform Netflix menggunakan Python dan visualisasi data.", link: "https://bisa.ai/portofolio/detail/NjQ3Mg" },
    { title: "Klasifikasi Pesan Spam dengan API Flask", desc: "Penerapan model klasifikasi spam dalam API sederhana menggunakan Flask.", link: "https://bisa.ai/portofolio/detail/NTg5Ng" },
    { title: "Image Recognition dengan Template Matching", desc: "Pengenalan objek pada gambar menggunakan metode template matching di OpenCV.", link: "https://bisa.ai/portofolio/detail/NjE5OA" },
    { title: "Full Stack Notes App with Random Quotes", desc: "Aplikasi catatan berbasis React Native dan Flask API dengan fitur kutipan acak.", link: "https://bisa.ai/portofolio/detail/NjAzOA" }
  ],
  cvFile: "files/Futia_Azka_CV.pdf"
};

/* --- Populate halaman jika elemen ada --- */
document.addEventListener('DOMContentLoaded', () => {
  // populate About
  const aboutEl = document.querySelector('.about-text');
  if (aboutEl) aboutEl.textContent = cvData.about;

  // education
  const eduBlock = document.querySelector('.education-block');
  if (eduBlock) {
    eduBlock.innerHTML = '';
    cvData.education.forEach(ed => {
      const item = document.createElement('div');
      item.className = 'edu-item';
      item.innerHTML = `<strong>${ed.institution}</strong><div class="muted">${ed.degree} • ${ed.period}${ed.note ? ' • ' + ed.note : ''}</div>`;
      eduBlock.appendChild(item);
    });
  }

  // experience list
  const expList = document.getElementById('experience-list');
  if (expList) {
    expList.innerHTML = '';
    cvData.experience.forEach(ex => {
      const el = document.createElement('div');
      el.className = 'timeline-item';
      el.innerHTML = `<h3>${ex.title}</h3><div class="muted">${ex.role} • ${ex.period}</div><p class="muted">${ex.details}</p>`;
      expList.appendChild(el);
    });
  }

  // certifications
  const certList = document.getElementById('cert-list');
  if (certList) {
    certList.innerHTML = '';
    cvData.certifications.forEach(cert => {
      const li = document.createElement('li');
      li.innerHTML = `<a href="${cert.link}" target="_blank" rel="noopener">${cert.title}</a><div class="small muted">${cert.period || ''}</div>`;
      certList.appendChild(li);
    });
  }

  // skills
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = '';
    const langs = makeGroup('Bahasa', cvData.skills.languages);
    const tools = makeGroup('Alat & Software', cvData.skills.tools);
    const prog = makeGroup('Pemrograman (dasar)', cvData.skills.programming);
    skillsGrid.appendChild(langs);
    skillsGrid.appendChild(tools);
    skillsGrid.appendChild(prog);
  }

  // portfolio (tanpa gambar)
  const projectsList = document.getElementById('projects-list');
  if (projectsList) {
    projectsList.innerHTML = '';
    cvData.projects.forEach(p => {
      const el = document.createElement('div');
      el.className = 'project-item';
      el.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p><a href="${p.link}" target="_blank" rel="noopener">View Project →</a>`;
      projectsList.appendChild(el);
    });
  }

  // contact
  const phoneEl = document.getElementById('contact-phone');
  const emailEl = document.getElementById('contact-email');
  const linkedinEl = document.getElementById('contact-linkedin');
  if (phoneEl) { phoneEl.textContent = cvData.phone; phoneEl.href = 'tel:' + cvData.phone.replace(/\s+/g,''); }
  if (emailEl) { emailEl.textContent = cvData.email; emailEl.href = 'mailto:' + cvData.email; }
  if (linkedinEl) { linkedinEl.href = cvData.linkedin; linkedinEl.textContent = cvData.linkedin.replace(/^https?:\/\//,''); }

  // ensure download CV links point to file
  document.querySelectorAll('a[href="files/Futia_Azka_CV.pdf"]').forEach(a=>{
    a.href = cvData.cvFile;
    a.setAttribute('download', `${cvData.name.replace(/\s+/g,'_')}_CV.pdf`);
  });

  // set active sidebar link based on current path
  setActiveSidebar();

  // page transition: intercept clicks to animate exit then navigate
  document.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href') || '';
    // only intercept internal html links (same origin, .html) and not anchor-only
    if (href.match(/\.html$/) || href === 'index.html') {
      a.addEventListener('click', function(e){
        // allow ctrl/cmd click to open in new tab
        if (e.metaKey || e.ctrlKey || this.target === '_blank') return;
        e.preventDefault();
        document.documentElement.classList.add('is-exiting');
        setTimeout(()=> {
          window.location.href = this.href;
        }, 280);
      });
    }
  });

});

/* helpers */
function makeGroup(title, arr){
  const wrap = document.createElement('div');
  wrap.className = 'skill-group';
  const head = document.createElement('div');
  head.style.width = '100%';
  head.style.fontWeight = '700';
  head.style.marginBottom = '.5rem';
  head.textContent = title;
  wrap.appendChild(head);
  arr.forEach(s => {
    const pill = document.createElement('div');
    pill.className = 'skill-pill';
    pill.textContent = s;
    wrap.appendChild(pill);
  });
  return wrap;
}

function setActiveSidebar(){
  const links = Array.from(document.querySelectorAll('.sidebar nav a'));
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a=>{
    a.classList.remove('active');
    const href = a.getAttribute('href');
    if (!href) return;
    // normalize index.html vs ''
    if ((href === path) || (href === 'index.html' && path === 'index.html')) {
      a.classList.add('active');
    }
  });
}
