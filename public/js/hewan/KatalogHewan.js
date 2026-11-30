import { buatObjekHewan } from './buatObjekHewan.js';

// Katalog menjadi satu-satunya tempat untuk menyimpan kumpulan objek hewan.
export class KatalogHewan {
  // ENKAPSULASI: Daftar ini hanya dapat diganti atau dibaca melalui fungsi kelas.
  #daftarHewan = [];

  gantiData(dataDariServer, fungsiPengurutan) {
    const objekHewan = dataDariServer.map(buatObjekHewan);
    this.#daftarHewan = fungsiPengurutan
      ? fungsiPengurutan(objekHewan)
      : objekHewan;
  }

  semua() {
    // Salinan daftar diberikan agar pemanggil tidak bisa mengubah daftar di dalam kelas.
    return [...this.#daftarHewan];
  }

  cariDenganId(id) {
    return this.#daftarHewan.find(hewan => String(hewan.id) === String(id));
  }
}
