var products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];

function hienthi() {
  var ds=document.getElementById("product-list");
  ds.innerHTML="";
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var item = document.createElement("li");
    item.innerHTML = p.name +"-"+ p.price + "VND <button onclick='sua("+p.id+")'>Sửa giá</button>";
    ds.appendChild(item);
  }
}
hienthi();
function sua(id) {
  var gia_moi = prompt("Nhập giá mới");
  gia_moi = Number(gia_moi);
  var index = -1;
  for (var j = 0; j < products.length; j++) {
    if (products[j].id == id) {
      index = j;
      break;
    }
  }
    if (index != -1) {
    products[index].price = gia_moi;
    hienthi();
  }
}