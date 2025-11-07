document.addEventListener('DOMContentLoaded', async () => {
  const THEME_KEY = 'sc-theme';
  const toggle = document.getElementById('theme-toggle');
  toggle.checked = (document.documentElement.getAttribute('data-theme') === 'dark');
  toggle.addEventListener('change', () => {
    const val = toggle.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', val);
    localStorage.setItem(THEME_KEY, val);
  });

  // ===== DOM (Diperbarui) =====
  const welcomeInfo = document.getElementById('welcome-info'); // BARU
  const goToListBtn = document.getElementById('go-to-main');   // BARU
  const openInfoBtn = document.getElementById('open-info');     // BARU

  const landing = document.getElementById('landing');
  const detail = document.getElementById('detail');
  const ecodesInfo = document.getElementById('ecodes-info');
  const goHome = document.getElementById('go-home');
  const backBtn = document.getElementById('back-to-home');

  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  const resultsWrap = document.getElementById('search-results');
  const openScannerBtn = document.getElementById('open-scanner');
  const suggestionsContainer = document.getElementById('search-suggestions');

  const namaMakanan = document.getElementById('nama-makanan');
  const ukuranPorsi = document.getElementById('ukuran-porsi');
  const tabelGizi = document.getElementById('tabel-gizi');
  const persenAKG = document.getElementById('persen-akg');
  const rincianMakro = document.getElementById('rincian-makro');
  const fotoMakanan = document.getElementById('foto-makanan');
  const fotoMakananNA = document.getElementById('foto-makanan-na');
  const infoManufaktur = document.getElementById('info-manufaktur');
  const infoUkuran = document.getElementById('info-ukuran');
  const infoBarcode = document.getElementById('info-barcode');
  const infoBarcodeImg = document.getElementById('info-barcode-img');
  const infoKal = document.getElementById('info-kalori');
  const infoLemak = document.getElementById('info-lemak');
  const infoKarbo = document.getElementById('info-karbo');
  const infoProtein = document.getElementById('info-protein');

  let macroChart;

  // ===== CSV =====
  let CSV_DATA = [];

  async function loadCSV() {
    try {
        const res = await fetch('./dataset/composition.csv');
        if (!res.ok) throw new Error(`HTTP error! ${res.status}`);

        const text = await res.text();
        const lines = text.trim().split('\n');

        // hapus quotes di header
        const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));

        return lines.slice(1).map(line => {
        const cols = line.split(',');
        const obj = {};

        headers.forEach((h, i) => {
            const val = (cols[i] || '').trim().replace(/^"|"$/g, ''); // hapus quotes di value
            // mapping alias
            switch(h) {
            case 'barcode_id': obj['barcode'] = val; break;
            case 'product_name': obj['product_name'] = val; break;
            case 'manufacturer': obj['brand'] = val; break;
            case 'size_weight': obj['weight'] = val; obj['nf_serving_size'] = val; break;
            case 'unit': obj['unit'] = val; break;
            case 'total_calories': obj['nf_calories'] = val; break;
            case 'total_fat': obj['nf_total_fat'] = val; break;
            case 'saturated_fat': obj['nf_saturated_fat'] = val; break;
            case 'salt_mg': obj['nf_sodium'] = val; break;
            case 'total_carbohydrates': obj['nf_total_carbs'] = val; break;
            case 'total_sugar': obj['nf_total_sugars'] = val; break;
            case 'protein': obj['nf_protein'] = val; break;
            case 'image_product_link': obj['main_image'] = val; break;
            case 'image_barcode_link': obj['barcode_image'] = val; break;
            case 'created_at': obj['product_created_at'] = val; break;
            case 'updated_at': obj['product_updated_at'] = val; obj['nf_updated_at'] = val; break;
            default: obj[h] = val; break; // sisanya
            }
        });

        // nilai default untuk key yang tidak ada di CSV
        if(!obj.category) obj.category = '';
        if(!obj.description) obj.description = '';
        if(!obj.price) obj.price = 0;
        if(!obj.nf_trans_fat) obj.nf_trans_fat = 0;
        if(!obj.nf_cholesterol) obj.nf_cholesterol = 0;
        if(!obj.nf_dietary_fiber) obj.nf_dietary_fiber = 0;

        return obj;
        });

    } catch(e) {
        console.warn("CSV gagal load, pakai demo", e);
        return [
        {
            product_id: '1',
            product_name:'Indomie Soto',
            brand:'Indomie',
            barcode:'8991234567890',
            main_image:null,
            nf_serving_size:100,
            nf_calories:380,
            nf_total_fat:14,
            nf_saturated_fat:6,
            nf_protein:8,
            nf_total_carbs:54,
            nf_total_sugars:2,
            nf_sodium:1200
        }
        ];
    }
  }

  // Load CSV data
  CSV_DATA = await loadCSV();

  // ===== HELPERS =====
  // Transform Google Drive URL to direct link
  function transformGoogleDriveUrl(url) {
    if (!url || url.toUpperCase() === 'NULL') 
        return 'https://placehold.co/64x64/e0e0e0/757575?text=No+Image';
    
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
        // return `https://drive.google.com/uc?export=view&id=${match[1]}`;
        return `https://lh3.googleusercontent.com/d/${match[1]}`;   
    }
    return url;
  }

  // ===== ROUTER (Diperbarui) =====
  function show(section) {
    // Sembunyikan semua dulu
    welcomeInfo.hidden = true;
    landing.hidden = true;
    detail.hidden = true;
    ecodesInfo.hidden = true;
    openInfoBtn.hidden = true; // Sembunyikan tombol 'Lihat Info' secara default

    if (section === 'info') {
      welcomeInfo.hidden = false;
      // Di halaman info, 'Lihat Info' tidak perlu (sudah ada tombol lanjutkan)
      window.scrollTo({ top:0, behavior:'smooth' });
    } else if (section === 'home') {
      landing.hidden = false;
      ecodesInfo.hidden = false;
      openInfoBtn.hidden = false; // Tampilkan tombol 'Lihat Info'
      searchInput.focus();
    } else { // detail
      detail.hidden = false;
      openInfoBtn.hidden = false; // Tampilkan tombol 'Lihat Info'
      window.scrollTo({ top:0, behavior:'smooth' });
    }
  }

  // ===== EVENT LISTENERS (Diperbarui) =====
  goHome.addEventListener('click', ()=>{ show('home'); });
  backBtn.addEventListener('click', ()=>{ show('home'); });

  // Event listener baru: Lanjutkan ke Aplikasi Utama
  goToListBtn.addEventListener('click', ()=>{ show('home'); });

  // Event listener baru: Lihat Info
  openInfoBtn.addEventListener('click', ()=>{ show('info'); });

  // ... (Sisa event listener lama) ...
  searchForm.addEventListener('submit', e=>{ e.preventDefault(); doSearch(searchInput.value); });
  searchInput.addEventListener('input', ()=> {
    const q = searchInput.value.trim();
    if (!q) { resultsWrap.innerHTML=''; renderSuggestions([]); return; }
    getSuggestions(q);
  });
  document.addEventListener('click', e=>{ if(!searchForm.contains(e.target)) suggestionsContainer.style.display='none'; });


  // ===== SEARCH (Tidak Berubah) =====
  function renderResults(list) {
    resultsWrap.innerHTML = '';
    if (!list.length) {
      resultsWrap.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center">Tidak ada hasil.</div>';
      return;
    }
    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'result-card'; card.role='button'; card.tabIndex=0;

      const img = document.createElement('img');
    //   console.log("p.main_image:", p.main_image, "\nimg.src:", img.src);
      img.className='result-thumb';
      if (p.main_image && p.main_image !== 'NULL') img.src = transformGoogleDriveUrl(p.main_image);
      else img.src = 'https://placehold.co/64x64/e0e0e0/757575?text=No+Image';
    //   console.log("\n\np.main_image:", p.main_image, "\nimg.src:", img.src);
      img.alt = p.product_name;

      const meta = document.createElement('div'); meta.className='result-meta';
      const title = document.createElement('div'); title.className='result-title'; title.textContent=p.product_name;
      const sub = document.createElement('div'); sub.className='result-sub';
      sub.textContent=`${p.brand||'Tanpa Merek'} • ${p.barcode||'-'}`;
      meta.append(title, sub);
      card.append(img, meta);

      card.addEventListener('click', ()=> openDetail(p));
      card.addEventListener('keyup', e=>{ if(e.key==='Enter'||e.key===' ') openDetail(p); });

      resultsWrap.appendChild(card);
    });
  }

  async function doSearch(q) {
    const query = (q||'').trim().toLowerCase();
    if (!query || query.length<2) {
      resultsWrap.innerHTML='';
      return;
    }

    // Cari di product_name saja untuk query suggestions
    const filtered = CSV_DATA.filter(p =>
        (p.product_name || '').toLowerCase().includes(query.toLowerCase())
    );
    // console.log(`Search for "${query}", found ${filtered.length} items.`);
    // console.log(JSON.stringify(filtered, null, 2));

    renderResults(filtered);
  }

  function renderSuggestions(suggestions) {
    // console.log("renderSuggestions: ", suggestions);
    suggestionsContainer.innerHTML='';
    if (!suggestions.length) { suggestionsContainer.style.display='none'; return; }
    suggestions.forEach(s=>{
    //   console.log("s:", JSON.stringify(s));
    //   console.log("s.product_name: ", s.product_name);
      const item = document.createElement('div'); item.className='suggestion-item';
      item.textContent=s.product_name;
      item.addEventListener('click', ()=>{
        searchInput.value = s.product_name;
        doSearch(s.product_name);
      });
      suggestionsContainer.appendChild(item);
    });
    suggestionsContainer.style.display='block';
  }
  
  function getSuggestions(query) {
    // console.log("getSuggestions for:", query);
    
    // Cari di product_name saja untuk query suggestions
    const filtered = CSV_DATA.filter(p =>
        (p.product_name || '').toLowerCase().includes(query.toLowerCase())
    );
    // console.log(`Suggestions for "${query}", found ${filtered.length} items.`);

    // Tampilkan maksimal 10 saran saja
    renderSuggestions(filtered.slice(0, 10));
  }


  // ===== DETAIL (Tidak Berubah) =====
  function openDetail(p) {
    namaMakanan.textContent = p.product_name;
    ukuranPorsi.textContent = (p.nf_serving_size||100)+' g';

    if (p.main_image) {
      const transformed = transformGoogleDriveUrl(p.main_image);
      fotoMakanan.src = transformed;
      fotoMakanan.hidden=false;
      fotoMakananNA.hidden=true;
    } else { fotoMakanan.hidden=true; fotoMakananNA.hidden=false; }

    // Menampilkan barcode image jika ada
    // console.log("p.barcode_image:", p.barcode_image, "\ninfoBarcodeImg.src sebelum:", infoBarcodeImg.src);
    if (p.barcode_image && p.barcode_image !== 'NULL') {
        const transformed = transformGoogleDriveUrl(p.barcode_image);
        infoBarcodeImg.src = transformed;
        infoBarcodeImg.alt = `Barcode untuk ${p.product_name}`;
        infoBarcodeImg.hidden = false;
        // infoBarcodeImgNA.hidden = true;
    } 
    else {
        // Menyembunyikan tulisan "Gambar barcode belum tersedia"  jika tidak ada
        infoBarcodeImg.src = 'https://placehold.co/64x64/e0e0e0/757575?text=No+Image';
        infoBarcodeImg.hidden = false;
    }

    infoManufaktur.textContent = p.brand||'-';
    infoUkuran.textContent = p.weight?`${p.weight} ${p.unit||''}`:'-';
    infoBarcode.textContent = p.barcode||'-';

    tabelGizi.innerHTML='';
    const nutrients = [
      {label:'Energi', value:p.nf_calories||0, unit:'Kal'},
      {label:'Lemak', value:p.nf_total_fat||0, unit:'g'},
      {label:'Lemak Jenuh', value:p.nf_saturated_fat||0, unit:'g'},
      {label:'Protein', value:p.nf_protein||0, unit:'g'},
      {label:'Karbohidrat', value:p.nf_total_carbs||0, unit:'g'},
      {label:'Gula', value:p.nf_total_sugars||0, unit:'g'},
      {label:'Sodium', value:p.nf_sodium||0, unit:'mg'}
    ];
    nutrients.forEach(n=>{
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${n.label}</td><td>${n.value} ${n.unit}</td>`;
      tabelGizi.appendChild(tr);
    });

    const energi = nutrients.find(n=>n.label.toLowerCase().includes('energi'));
    const lemak = nutrients.find(n=>n.label.toLowerCase()==='lemak');
    const karb = nutrients.find(n=>n.label.toLowerCase().startsWith('karbo'));
    const prot = nutrients.find(n=>n.label.toLowerCase().startsWith('protein'));
    infoKal.textContent = energi? energi.value:0;
    infoLemak.textContent = lemak?`${lemak.value}${lemak.unit}`:'0g';
    infoKarbo.textContent = karb?`${karb.value}${karb.unit}`:'0g';
    infoProtein.textContent = prot?`${prot.value}${prot.unit}`:'0g';
    persenAKG.textContent = energi?`≈ ${Math.round((energi.value/2000)*100)}% dari AKG*`:'≈ 0% dari AKG*';

    // Makro chart
    const ctx = document.getElementById('macro-chart').getContext('2d');
    if (macroChart) macroChart.destroy();
    const carbsGram = p.nf_total_carbs||0;
    const proteinGram = p.nf_protein||0;
    const fatGram = p.nf_total_fat||0;
    const carbsCal = carbsGram*4, proteinCal=proteinGram*4, fatCal=fatGram*9;
    const totalMacro = carbsCal+proteinCal+fatCal;
    const carbsPercent = totalMacro?Math.round((carbsCal/totalMacro)*100):0;
    const proteinPercent = totalMacro?Math.round((proteinCal/totalMacro)*100):0;
    const fatPercent = 100-carbsPercent-proteinPercent;
    rincianMakro.textContent=`Karbohidrat ${carbsPercent}%, Protein ${proteinPercent}%, Lemak ${fatPercent}%`;

    const css = getComputedStyle(document.documentElement);
    macroChart = new Chart(ctx,{
      type:'doughnut',
      data:{
        labels:['Karbo','Protein','Lemak'],
        datasets:[{ data:[carbsPercent, proteinPercent, fatPercent],
                    backgroundColor:[
                      css.getPropertyValue('--chart-carb')?.trim()||'#42a5f5',
                      css.getPropertyValue('--chart-protein')?.trim()||'#66bb6a',
                      css.getPropertyValue('--chart-fat')?.trim()||'#ff7043'
                    ]}]
      },
      options:{plugins:{legend:{position:'bottom'}}, cutout:'65%'}
    });

    show('detail');
  }

  // ===== SCANNER (Tidak Berubah) =====
  const modal = document.getElementById('scanner-modal');
  const closeEls = Array.from(modal.querySelectorAll('[data-close]'));
  const cameraSelect = document.getElementById('camera-select');
  const switchBtn = document.getElementById('switch-camera');
  const fileInput = document.getElementById('barcode-file');
  let html5Qrcode;
  let activeCamId = null;

  async function startWithCamera(deviceIdOrFacingMode) {
    if (!html5Qrcode) html5Qrcode = new Html5Qrcode('qr-reader');
    const config = {
      fps: 12,
      qrbox: { width: 260, height: 140 },
      formatsToSupport: [
        Html5QrcodeSupportedFormats.EAN_13,
        Html5QrcodeSupportedFormats.EAN_8,
        Html5QrcodeSupportedFormats.UPC_A,
        Html5QrcodeSupportedFormats.UPC_E
      ]
    };
    await html5Qrcode.start(
      deviceIdOrFacingMode,
      config,
      async (decodedText) => {
        handleScanResult(decodedText);
      },
      _ => {}
    );
  }

  function bestBackCamera(cameras) {
    const back = cameras.find(c => /back|rear|environment/i.test(c.label));
    return back ? back.id : (cameras[0] && cameras[0].id);
  }

  function populateCameraSelect(cameras, selectedId) {
    cameraSelect.innerHTML = '';
    cameras.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id; opt.textContent = c.label || c.id;
      if (c.id === selectedId) opt.selected = true;
      cameraSelect.appendChild(opt);
    });
  }

  async function openScanner() {
    modal.hidden = false; modal.setAttribute('aria-hidden', 'false');
    try {
      const cameras = await Html5Qrcode.getCameras();
      if (!cameras || cameras.length === 0) {
        alert('Kamera tidak ditemukan. Coba “Scan dari Foto”.');
        return;
      }
      activeCamId = bestBackCamera(cameras);
      populateCameraSelect(cameras, activeCamId);
      await startWithCamera(activeCamId);
    } catch (err) {
      console.error('Tidak bisa akses kamera:', err);
      try {
        await startWithCamera({ facingMode: 'environment' });
      } catch (e) {
        alert('Akses kamera gagal. Coba “Scan dari Foto”.');
      }
    }
  }

  function stopScanner() {
    if (html5Qrcode && html5Qrcode.isScanning) {
      html5Qrcode.stop().catch(()=>{}).finally(()=>{
        modal.hidden = true; modal.setAttribute('aria-hidden','true');
      });
    } else {
      modal.hidden = true; modal.setAttribute('aria-hidden','true');
    }
  }

  openScannerBtn.addEventListener('click', openScanner);
  cameraSelect.addEventListener('change', async () => {
    const newId = cameraSelect.value;
    if (newId && newId !== activeCamId) {
      await html5Qrcode.stop().catch(() => {});
      activeCamId = newId;
      await startWithCamera(activeCamId);
    }
  });
  switchBtn.addEventListener('click', async () => {
    const opts = Array.from(cameraSelect.options);
    if (opts.length < 2) return;
    const idx = opts.findIndex(o => o.value === cameraSelect.value);
    const next = opts[(idx + 1) % opts.length].value;
    cameraSelect.value = next;
    cameraSelect.dispatchEvent(new Event('change'));
  });
  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      if (!html5Qrcode) html5Qrcode = new Html5Qrcode('qr-reader');
      // Hentikan kamera jika sedang aktif agar tidak bentrok
      if (html5Qrcode.isScanning) {
        await html5Qrcode.stop();
      }
      const result = await html5Qrcode.scanFile(file, true);
      handleScanResult(result);
    } catch (err) {
      // Tampilkan pesan error yang lebih spesifik
      const errorMessage = typeof err === 'string' ? err : err.message;
      console.error('Scan from file error:', errorMessage);
      alert(`Gagal memindai dari foto. Pesan: ${errorMessage}`);
    } finally {
      e.target.value = '';
    }
  });
  closeEls.forEach(el => el.addEventListener('click', stopScanner));
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.classList.contains('modal-backdrop')) stopScanner();
  });

  // Logika Awal (Diperbarui): Tampilkan halaman info di awal
  if (location.hash === '#home' || location.hash === '') {
      // Jika URL memiliki hash '#home' atau tidak ada hash sama sekali,
      // tampilkan halaman info
      show('info');
  } else {
      // Jika ada hash lain (misalnya setelah scan/klik, jika diimplementasikan),
      // maka tampilkan halaman utama/detail
      show('home');
      doSearch('Indomie');
  }

  function isValidEan13(code) {
    if (!/^\d{13}$/.test(code)) return false;
    const digits = code.split('').map(d=>+d);
    const sum = digits.slice(0,12).reduce((acc,d,i)=> acc + d * (i%2===0?1:3), 0);
    const check = (10 - (sum % 10)) % 10;
    return check === digits[12];
  }

  function normalizeBarcode(raw) {
    return String(raw || '').replace(/\D/g, '');
  }

  function handleScanResult(raw) {
    const code = normalizeBarcode(raw);

    const onlyDigitsLenOK = /^\d{8,14}$/.test(code);
    const ean13OK = (code.length !== 13) || isValidEan13(code);

    if (!onlyDigitsLenOK || !ean13OK) {
      alert('Barcode tidak valid. Pastikan EAN-13/EAN-8/UPC dengan digit benar.');
      return;
    }

    // Cari produk di CSV_DATA berdasarkan barcode
    const product = CSV_DATA.find(p => p.barcode === code);

    if (product) {
      openDetail(product);
      stopScanner(); // Tutup modal setelah sukses
    } else {
      alert(`Produk dengan barcode ${code} tidak ditemukan di dalam data.`);
    }
  }
});