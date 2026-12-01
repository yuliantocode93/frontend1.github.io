const tampilNamaFunction = function (nama) {
  return `Halo, ${nama}`;
};
console.log(tampilNamaFunction("Koko"));

const tampilNamaArrow = (nama) => `Halo, ${nama}`;
console.log(tampilNamaArrow("Koko Koki"));

const tampilNamaWaktu = (nama, waktu) => `Selamat ${waktu}, ${nama}`;
console.log(tampilNamaWaktu("koko", "malam"));

const tampilNamaSatu = (nama) => `Halo, ${nama}`;
console.log(tampilNamaSatu("Koko Koki"));

const tampilHello = () => "hello world";
console.log(tampilHello());

const mahasiswa = ["koko", "uus", "kwonyuli"];

const jumlahHurufFunction = mahasiswa.map(function (nama) {
  return nama.length;
});
console.log(jumlahHurufFunction);

const jumlahHurufArrow = mahasiswa.map((nama) => nama.length);
console.log(jumlahHurufArrow);

const dataJumlahHuruf = mahasiswa.map((nama) => ({
  nama: nama,
  jumlahHuruf: nama.length,
}));
console.table(dataJumlahHuruf);

const MahasiswaFunction = function () {
  this.nama = "koko";
  this.umur = 34;
  this.sayHello = function () {
    console.log(`Halo, nama saya ${this.nama}, dan saya ${this.umur} tahun`);
  };
};

const mahasiswaFunction = new MahasiswaFunction();
mahasiswaFunction.sayHello();

const MahasiswaArrow = function () {
  this.nama = "koko";
  this.umur = 34;
  this.sayHello = () => {
    console.log(`Halo, nama saya ${this.nama}, dan saya ${this.umur} tahun`);
  };
};

const mahasiswaArrow = new MahasiswaArrow();
mahasiswaArrow.sayHello();

const mhs1 = {
  nama: "koko",
  umur: 34,
  sayHello: function () {
    console.log(`Halo, nama saya ${this.nama}, dan saya ${this.umur} tahun`);
  },
};
mhs1.sayHello();

const MahasiswaTimer = function () {
  this.nama = "koko";
  this.umur = 34;
  let jumlahInterval = 0;
  const id = setInterval(() => {
    console.log(this.umur++);
    jumlahInterval++;

    if (jumlahInterval === 10) {
      clearInterval(id);
    }
  }, 500);
};

const mahasiswaTimer = new MahasiswaTimer();
