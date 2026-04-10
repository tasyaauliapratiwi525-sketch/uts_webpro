const menuData = [
  {
    nama: 'Steak Wagyu',
    harga: 'Rp350.000',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500',
  },
  {
    nama: 'Lobster Butter',
    harga: 'Rp400.000',
    img: 'images/lobster.jpg',
  },

  {
    nama: 'Salmon Grill',
    harga: 'Rp250.000',
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500',
  },

  {
    nama: 'Pasta Truffle',
    harga: 'Rp220.000',
    img: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500',
  },

  {
    nama: 'Beef Wellington',
    harga: 'Rp450.000',
    img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500',
  },

  {
    nama: 'Sushi Premium',
    harga: 'Rp300.000',
    img: 'images/sushi.jpg',
  },

  {
    nama: 'Wine Red',
    harga: 'Rp500.000',
    img: 'images/wine.jpg',
  },

  {
    nama: 'Cocktail Gold',
    harga: 'Rp150.000',
    img: 'images/cocktail.jpg',
  },

  {
    nama: 'Espresso',
    harga: 'Rp80.000',
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
  },

  {
    nama: 'Mocktail Luxury',
    harga: 'Rp120.000',
    img: 'images/mocktail.jpg',
  },
];

const container = document.getElementById('menuContainer');

function tampilMenu() {
  container.innerHTML = '';
  menuData.forEach((item, index) => {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
            <img src="${item.img}">
            <h3>${item.nama}</h3>
        `;

    card.onclick = function () {
      alert(item.nama + '\nHarga: ' + item.harga);
    };

    container.appendChild(card);
  });
}

tampilMenu();

/* TAMBAH MENU (DOM) */
function tambahMenu() {
  menuData.push({
    nama: 'Menu Baru',
    harga: 'Rp100.000',
    img: 'https://source.unsplash.com/250x150/?food',
  });
  tampilMenu();
}

/* VALIDASI FORM */
document.getElementById('formReg').addEventListener('submit', function (e) {
  e.preventDefault();

  let nama = document.getElementById('nama');
  let email = document.getElementById('email');
  let telepon = document.getElementById('telepon');

  let valid = true;

  if (nama.value === '') {
    nama.nextElementSibling.innerText = 'Nama wajib diisi';
    valid = false;
  }

  if (!email.value.includes('@')) {
    email.nextElementSibling.innerText = 'Email tidak valid';
    valid = false;
  }

  if (telepon.value <= 0) {
    telepon.nextElementSibling.innerText = 'Harus angka positif';
    valid = false;
  }

  if (valid) {
    alert('Registrasi berhasil!');
  }
});
