// script.js – Pencarian via NISN atau NIS

(function () {
  const nisnInput    = document.getElementById('nisnInput');
  const nisInput     = document.getElementById('nisInput');
  const btnNisn      = document.getElementById('searchBtnNisn');
  const btnNis       = document.getElementById('searchBtnNis');
  const section      = document.getElementById('resultSection');
  const notFound     = document.getElementById('notFound');
  const notFoundTitle = document.getElementById('notFoundTitle');
  const notFoundMsg  = document.getElementById('notFoundMsg');
  const foundCard    = document.getElementById('foundCard');

  // ── Tampilkan hasil ──
  function tampilkan(siswa) {
    document.getElementById('resNama').textContent   = siswa.nama;
    document.getElementById('resNisn').textContent   = siswa.nisn;
    document.getElementById('resNis').textContent    = siswa.nis;
    document.getElementById('resStatus').textContent = siswa.status;

    notFound.classList.add('hidden');
    foundCard.classList.remove('hidden');
    foundCard.classList.remove('pop-in');
    void foundCard.offsetWidth;
    foundCard.classList.add('pop-in');

    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ── Tampilkan tidak ditemukan ──
  function tidakDitemukan(jenis, nilai) {
    notFoundTitle.textContent = jenis + ' Tidak Ditemukan';
    notFoundMsg.textContent   = jenis + ' "' + nilai + '" tidak ada dalam data. Periksa kembali dan coba lagi.';

    foundCard.classList.add('hidden');
    notFound.classList.remove('hidden');
    notFound.classList.remove('pop-in');
    void notFound.offsetWidth;
    notFound.classList.add('pop-in');

    section.classList.remove('hidden');
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ── Animasi shake input ──
  function shake(el) {
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 450);
  }

  // ── Cari by NISN ──
  function cariNisn() {
    const q = nisnInput.value.trim();
    if (!q) { shake(nisnInput); nisnInput.focus(); return; }
    const siswa = students.find(s => s.nisn === q);
    if (siswa) tampilkan(siswa);
    else tidakDitemukan('NISN', q);
  }

  // ── Cari by NIS ──
  function cariNis() {
    const q = nisInput.value.trim();
    if (!q) { shake(nisInput); nisInput.focus(); return; }
    const siswa = students.find(s => s.nis === q);
    if (siswa) tampilkan(siswa);
    else tidakDitemukan('NIS', q);
  }

  // ── Event listeners ──
  btnNisn.addEventListener('click', cariNisn);
  btnNis.addEventListener('click', cariNis);

  nisnInput.addEventListener('keydown', e => { if (e.key === 'Enter') cariNisn(); });
  nisInput.addEventListener('keydown',  e => { if (e.key === 'Enter') cariNis(); });

  // Bersihkan result saat user mulai ketik di input lain
  nisnInput.addEventListener('input', () => {
    section.classList.add('hidden');
    nisInput.value = '';
  });
  nisInput.addEventListener('input', () => {
    section.classList.add('hidden');
    nisnInput.value = '';
  });

  // ── Inject keyframe shake ──
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-6px)}
      40%{transform:translateX(6px)}
      60%{transform:translateX(-4px)}
      80%{transform:translateX(4px)}
    }
    .shake { animation: shake 0.4s ease; }
  `;
  document.head.appendChild(style);
})();
