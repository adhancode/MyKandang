import { Hewan } from './Hewan.js';

// PEWARISAN: HewanRuminansia memakai data dan fungsi umum dari kelas Hewan.
export class HewanRuminansia extends Hewan {
  // OVERRIDING: Perluas kata kunci pencarian khusus untuk kelompok ruminansia.
  kataKunciPencarianTambahan() { return ['ruminansia']; }

  // POLIMORFISME: Tampilan kartu dan ikon ditentukan oleh jenis hewannya.
  get kelasTampilan() {
    return this.kind === 'Kambing' ? 'kambing' : this.kind === 'Domba' ? 'domba' : '';
  }

  get ikon() {
    return ({ Sapi: '🐄', Kambing: '🐐', Domba: '🐑' })[this.kind] || '🐾';
  }
}
