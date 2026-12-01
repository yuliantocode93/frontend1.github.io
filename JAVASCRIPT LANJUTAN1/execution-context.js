// EXECUTION CONTEXT, HOISTING & SCOPE

console.log(namaHoisting);
var namaHoisting = "koko";

var nama = "koko";
var umur = 29;

console.log(sayHello());

function sayHello() {
  return `Halo, nama saya ${nama}, saya ${umur} tahun.`;
}

var username = "@koko";

function cetakURL(username) {
  var instagramURL = "http://instagram.com/";
  return instagramURL + username;
}

console.log(cetakURL(username));

function satu() {
  var nama = "koko";
  console.log(nama);
}

function dua() {
  console.log(nama);
}

console.log(nama);
var nama = "erik";
satu();
dua("doddy");
console.log(nama);

function a() {
  console.log("ini a");

  function b() {
    console.log("ini b");

    function c() {
      console.log("ini c");
    }

    c();
  }
  b();
}
a();

// ANIMASI PADA BOX

const box = document.querySelector('.box');
box.addEventListener('click', function () {
    let satu = 'size';
    let dua = 'caption';

    if (this.classList.contains(satu)){
        [satu, dua] = [dua, satu];
    }

    this.classList.toggle(satu);
    setTimeout(() => {
        this.classList.toggle(dua);
    }, 600);
});