var products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];

function hienthi() {
  var list = document.getElementById("product-list");
  list.innerHTML = "";
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var item = document.createElement("li");
    item.innerHTML = p.name + " <button onclick='xoa(" + p.id + ")'>Xóa</button>";
    list.appendChild(item);
  }
}
hienthi();

function xoa(id) {
  var vitri = -1;
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      vitri = i;
      break;
    }
  }

  if (confirm("Bạn có chắc muốn xóa không")) {
    if (vitri !== -1) {
      products.splice(vitri, 1);
      hienthi();
    }
  }
}