
class Cuti {
  constructor(nama, hari) {
    this.nama = nama;
    this.hari = hari;
  }

  cekCuti(maxCuti, jenis) {
    if (this.hari <= maxCuti) {
      console.log(`${this.nama} mengambil ${this.hari} hari untuk ${jenis}. Disetujui.`);
    } else {
      console.log(`${this.nama} mengambil ${this.hari} hari untuk ${jenis}. Ditolak (melebihi ${maxCuti} hari).`);
    }
  }
}

class CutiTahunan extends Cuti {
  constructor(nama, hari) {
    super(nama, hari);
    this.jenis = "Cuti Tahunan";
    this.maxCuti = 12;
  }

  proses() {
    this.cekCuti(this.maxCuti, this.jenis);
  }
}

class CutiSakit extends Cuti {
  constructor(nama, hari) {
    super(nama, hari);
    this.jenis = "Cuti Sakit";
    this.maxCuti = 2;
  }

  proses() {
    this.cekCuti(this.maxCuti, this.jenis);
  }
}

class CutiMelahirkan extends Cuti {
  constructor(nama, hari) {
    super(nama, hari);
    this.jenis = "Cuti Melahirkan";
    this.maxCuti = 90;
  }

  proses() {
    this.cekCuti(this.maxCuti, this.jenis);
  }
}

// Pilih jenis cuti pakai if else
function ajukanCuti(nama, jenis, hari) {
  let cuti;

  if (jenis === "tahunan") {
    cuti = new CutiTahunan(nama, hari);
  } else if (jenis === "sakit") {
    cuti = new CutiSakit(nama, hari);
  } else if (jenis === "melahirkan") {
    cuti = new CutiMelahirkan(nama, hari);
  } else {
    console.log(`Jenis cuti "${jenis}" tidak dikenali.`);
    return;
  }

  cuti.proses();
}

ajukanCuti("Ayu", "tahunan", 10);
ajukanCuti("Rizqi", "sakit", 3);
ajukanCuti("Amalia", "melahirkan", 85);
ajukanCuti("Pandya", "tahunan", 15);
