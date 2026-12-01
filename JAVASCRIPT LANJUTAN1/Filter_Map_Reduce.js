const angka = [-1, 8, 9, 1, 4, -5, -4, 3, 2, 9];

// mencari angka >= 3

// for

const newAngka = [];
for (let i = 0; i < angka.length; i++) {
  if (angka[i] >= 3) {
    newAngka.push(angka[i]);
  }
}

console.log(newAngka);

// Filter
const newAngka1 = angka.filter((a) => a >= 3);
console.log(newAngka1);

// Map
// kalikan semua angka dengan 2
const newAngka2 = angka.map((a) => a * 2);
console.log(newAngka2);

// Reduce
// jumlahkan seluruh elemen pada array
const newAngka4 = angka.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  5,
);
console.log(newAngka4);

// Method Chaining
// cari angka > 5
// kalikan 3
// jumlahkan
const hasil = angka
  .filter((a) => a > 5) // 8,9,9
  .map((a) => a * 3) // 24, 27, 27
  .map((a) => a / 2) // 39
  .reduce((acc, curr) => acc + curr); // 78
console.log(hasil);
