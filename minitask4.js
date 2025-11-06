// Buat suatu program yang bisa digunakan untuk mengkategorisasikan suatu elemen-elemen dalam array berdasarkan tipe data berikut:

// Number

// String

// Boolean

// Object

// Array

// Tampilkan di layar berapa banyak data dari masing-masing tipe data diatas.

const arr = [1, '0', true, { key: 'value' }, [1]];
let counterArray = 0;
let counterNumber = 0;
let counterString = 0;
let counterBoolean = 0;
let counterObject = 0;

for (let i = 0; i < arr.length; i++) {
  if (Array.isArray(arr[i])) {
    counterArray++;
    console.log(arr[i], 'Array', 'ada', counterArray);
  } else if (typeof arr[i] === 'number') {
    counterNumber++;
    console.log(arr[i], 'Number', 'ada', counterNumber);
  } else if (typeof arr[i] === 'string') {
    counterString;
    console.log(arr[i], 'String', 'ada', counterString);
  } else if (typeof arr[i] === 'boolean') {
    counterBoolean;
    console.log(arr[i], 'Boolean', 'ada', counterBoolean);
  } else if (arr[i] instanceof Object) {
    counterObject;
    console.log(arr[i], 'Objeck', 'ada', counterObject);
  } else {
    console.log('tidak valid');
  }
}

// for (let i = 0; i <= arr.length; i++) {
//   if (Array.isArray(arr)) {
//     console.log(arr[i], 'Array');
//   } else {
//     console.log("Bukan array")
//   }
//    else if (typeof arr[i] === 'number') {
//     console.log(arr[i], 'Number');
//   } else if (typeof arr[i] === 'string') {
//     console.log(arr[i], 'String');
//   } else if (typeof arr[i] === 'boolean') {
//     console.log(arr[i], 'Boolean');
//   } else if (arr[i] instanceof Object) {
//     console.log(arr[i], 'Objeck');
//   } else {
//     console.log('tidak valid');
//   }
// }

// if (arr.length === Object) {
//   console.log('objec');
// } else {
//   console.log('bukan');
// }
