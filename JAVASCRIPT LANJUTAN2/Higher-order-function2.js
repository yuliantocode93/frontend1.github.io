const angka = [-1, 8, 9, 1, 4, -5, -4, 3, 2, 9];

const angkaDenganFor = [];
for (let i = 0; i < angka.length; i++) {
  if (angka[i] >= 3) {
    angkaDenganFor.push(angka[i]);
  }
}
console.log("For:", angkaDenganFor);

const angkaDenganFilter = angka.filter((a) => a >= 3);
console.log("Filter:", angkaDenganFilter);

const angkaDenganMap = angka.map((a) => a * 2);
console.log("Map:", angkaDenganMap);

const jumlahAngka = angka.reduce(
  (accumulator, currentValue) => accumulator + currentValue
);
console.log("Reduce:", jumlahAngka);

const hasil = angka
  .filter((a) => a > 5)
  .map((a) => a * 3)
  .map((a) => a / 2)
  .reduce((acc, curr) => acc + curr);
console.log("Method chaining:", hasil);
