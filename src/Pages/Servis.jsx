import { useState } from 'react';

function Servis() {
  // 1. LİSTELEME State'i (Araç, İşlem, Fiyat ve Tarih eklendi)
  const [islemler, setIslemler] = useState([
    { id: 1, arac: '34 XYZ 56 - Honda Civic', islem: 'Fren Balatası Değişimi', fiyat: 1500, tarih: '2026-03-18', durum: 'Bekliyor' },
    { id: 2, arac: '06 ABC 12 - VW Golf', islem: 'Periyodik Bakım', fiyat: 3500, tarih: '2026-03-16', durum: 'Tamamlandı' }
  ]);
  
  // Form inputları için state'ler
  const [yeniArac, setYeniArac] = useState('');
  const [yeniIslem, setYeniIslem] = useState('');
  const [yeniFiyat, setYeniFiyat] = useState('');
  const [yeniTarih, setYeniTarih] = useState('');

  // 2. EKLEME İşlemi
  const islemEkle = () => {
    // Kutulardan biri bile boşsa ekleme yapmasın
    if (!yeniArac || !yeniIslem || !yeniFiyat || !yeniTarih) return alert("Lütfen tüm alanları doldurun!");
    
    const yeni = { 
      id: Date.now(), 
      arac: yeniArac,
      islem: yeniIslem, 
      fiyat: Number(yeniFiyat), 
      tarih: yeniTarih,
      durum: 'Bekliyor' 
    };
    setIslemler([...islemler, yeni]);
    
    // İşlem bitince kutuları temizle
    setYeniArac(''); setYeniIslem(''); setYeniFiyat(''); setYeniTarih('');
  };

  // 3. SİLME İşlemi
  const islemSil = (id) => {
    setIslemler(islemler.filter(i => i.id !== id));
  };

  // 4. GÜNCELLEME İşlemi (Bekliyor / Tamamlandı)
  const durumGuncelle = (id) => {
    const guncelIslemler = islemler.map(i => {
      if (i.id === id) {
        return { ...i, durum: i.durum === 'Bekliyor' ? 'Tamamlandı' : 'Bekliyor' };
      }
      return i;
    });
    setIslemler(guncelIslemler);
  };

  // --- İSTATİSTİKLER ---
  const toplamCiro = islemler.reduce((toplam, i) => toplam + i.fiyat, 0);
  const bekleyenSayisi = islemler.filter(i => i.durum === 'Bekliyor').length;

  return (
    <div className="card shadow-lg p-4 mt-4 border-0 rounded-4">
      <h2 className="text-center text-primary mb-4 fw-bold">🛠️ Oto Servis İşlem Merkezi</h2>

      {/* Üst İstatistik Paneli */}
      <div className="row mb-4 text-center">
        <div className="col-md-4">
          <div className="card bg-light border-0 shadow-sm py-2">
            <h5 className="text-muted mb-1">Kayıtlı İşlem</h5>
            <h3 className="text-primary fw-bold">{islemler.length}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-light border-0 shadow-sm py-2">
            <h5 className="text-muted mb-1">Servisteki Araçlar</h5>
            <h3 className="text-warning fw-bold">{bekleyenSayisi}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-light border-0 shadow-sm py-2">
            <h5 className="text-muted mb-1">Toplam Ciro</h5>
            <h3 className="text-success fw-bold">{toplamCiro} ₺</h3>
          </div>
        </div>
      </div>

      {/* Kayıt Ekleme Alanı */}
      <div className="card bg-light p-3 border-0 mb-4 shadow-sm">
        <h6 className="text-muted mb-3">Yeni İşlem Kaydı Oluştur</h6>
        <div className="row g-2">
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Araç (Örn: 34 AB 123)" value={yeniArac} onChange={(e) => setYeniArac(e.target.value)} />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Yapılacak İşlem..." value={yeniIslem} onChange={(e) => setYeniIslem(e.target.value)} />
          </div>
          <div className="col-md-2">
            <input type="number" className="form-control" placeholder="Fiyat (₺)" value={yeniFiyat} onChange={(e) => setYeniFiyat(e.target.value)} />
          </div>
          <div className="col-md-2">
            <input type="date" className="form-control" value={yeniTarih} onChange={(e) => setYeniTarih(e.target.value)} />
          </div>
          <div className="col-md-1 d-grid">
            <button className="btn btn-success fw-bold" onClick={islemEkle}>Ekle</button>
          </div>
        </div>
      </div>

      {/* Servis Listesi Alanı */}
      <ul className="list-group shadow-sm">
        {islemler.map((islem) => (
          <li key={islem.id} className="list-group-item d-flex justify-content-between align-items-center p-3">
            <div style={{ opacity: islem.durum === 'Tamamlandı' ? 0.6 : 1 }}>
              <h5 className="mb-1" style={{ textDecoration: islem.durum === 'Tamamlandı' ? 'line-through' : 'none' }}>
                {islem.arac} <span className="badge bg-dark ms-2 fs-6">{islem.durum}</span>
              </h5>
              <p className="mb-0 text-muted">
                <strong>İşlem:</strong> {islem.islem} | <strong>Teslim:</strong> {islem.tarih}
              </p>
            </div>
            <div className="text-end">
              <h5 className="text-success fw-bold mb-2">{islem.fiyat} ₺</h5>
              <button className="btn btn-outline-warning btn-sm me-2 fw-bold" onClick={() => durumGuncelle(islem.id)}>
                {islem.durum === 'Bekliyor' ? '✔️ Tamamla' : 'Geri Al'}
              </button>
              <button className="btn btn-outline-danger btn-sm fw-bold" onClick={() => islemSil(islem.id)}>
                🗑️ Sil
              </button>
            </div>
          </li>
        ))}
      </ul>
      
    </div>
  );
}

export default Servis;