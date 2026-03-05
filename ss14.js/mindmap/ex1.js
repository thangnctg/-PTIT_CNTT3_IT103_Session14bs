var ds = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];

var cha = document.getElementById("product-list");

for (var i = 0; i < ds.length; i++) {
    var p = ds[i];
    var stt = i + 1;
    var the_div = document.createElement("div");
    the_div.innerHTML = "<div class='product'>" + stt + ". " + p.name + " - " + p.price + " VND </div>";
    cha.appendChild(the_div);
}