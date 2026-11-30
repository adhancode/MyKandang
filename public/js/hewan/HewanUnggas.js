import { Hewan } from './Hewan.js';

// PEWARISAN: HewanUnggas memakai data dan fungsi umum dari kelas Hewan.
export class HewanUnggas extends Hewan {
  // OVERRIDING: Perluas kata kunci pencarian khusus untuk kelompok unggas.
  kataKunciPencarianTambahan() { return ['unggas']; }

  // POLIMORFISME: Nama properti tampilannya sama dengan kelas lain,
  // tetapi unggas memberi hasil khusus untuk kartu dan ikon.
  get kelasTampilan() { return 'unggas'; }
  get ikon() { return this.kind === 'Ayam' ? '🐓' : '🦆'; }
}
