// Kelas dasar untuk data hewan yang dipakai di katalog MyKandang.
export class Hewan {
  // ENKAPSULASI: Data disimpan sebagai milik pribadi objek.
  // Bagian lain membacanya melalui getter di bawah, bukan mengubah data mentah langsung.
  #data;

  constructor(data = {}) {
    this.#data = Object.freeze({ ...data });
  }

  get id() { return this.#data.id; }
  get name() { return this.#data.name || ''; }
  get kind() { return this.#data.kind || ''; }
  get category() { return this.#data.category || ''; }
  get breed() { return this.#data.breed || ''; }
  get gender() { return this.#data.gender || ''; }
  get weight() { return this.#data.weight ?? null; }
  get age() { return this.#data.age || 'Umur tidak dicantumkan'; }
  get ageMonths() { return this.#data.ageMonths ?? null; }
  get health() { return this.#data.health || 'Belum dicantumkan'; }
  get price() { return Number(this.#data.price || 0); }
  get stockCount() { return Number(this.#data.stockCount || 0); }
  get stock() { return this.#data.stock || 'Habis'; }
  get description() { return this.#data.description || ''; }
  get images() { return this.#data.images || []; }
  get rating() { return this.#data.rating ?? null; }
  get reviews() { return Number(this.#data.reviews || 0); }

  // Dapat dioverride oleh kelas turunan untuk menambahkan kata kunci kelompok.
  kataKunciPencarianTambahan() {
    return [];
  }

  // ABSTRAKSI: Tampilan cukup meminta jawaban cocok/tidak cocok.
  // Rincian kolom yang diperiksa untuk pencarian disimpan di dalam fungsi ini.
  cocokDenganKataKunci(kataKunci) {
    const kata = kataKunci.trim().toLocaleLowerCase('id');
    if (!kata) return true;
    const informasi = [
      this.name,
      this.kind,
      this.category,
      this.breed,
      this.description,
      ...this.kataKunciPencarianTambahan(),
    ]
      .join(' ')
      .toLocaleLowerCase('id');
    return informasi.includes(kata);
  }

  // Nilai bawaan untuk hewan yang belum memiliki tampilan khusus.
  get kelasTampilan() { return ''; }
  get ikon() { return '🐾'; }
}
