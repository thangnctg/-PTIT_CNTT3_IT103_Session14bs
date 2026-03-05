let ds = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];

let onhap = document.getElementById("search-input");

function timkiem() {
let text = onhap.value;
let ketqua = "";

for (let i = 0; i < ds.length; i++) {
if (ds[i].name == text) {
ketqua = ds[i].name + " - " + ds[i].price + " VND";
}
}

let body = document.getElementsByTagName("body")[0];
let divmoi = document.createElement("div");
divmoi.innerText = ketqua;
   body.appendChild(divmoi);
onhap.value = "";
}

onhap.onkeydown = function(e) {
if (e.key == "Enter") {
timkiem();
}
};