import { Hewan } from './Hewan.js';
import { HewanUnggas } from './HewanUnggas.js';
import { HewanRuminansia } from './HewanRuminansia.js';

// Memilih kelas yang sesuai agar kartu katalog mendapat ikon dan warna yang tepat.
export function buatObjekHewan(data) {
  if (['Ayam', 'Bebek'].includes(data.kind)) return new HewanUnggas(data);
  if (['Sapi', 'Kambing', 'Domba'].includes(data.kind)) return new HewanRuminansia(data);
  return new Hewan(data);
}
