const dataKamar = [
  { id: 'R001', name: 'Kamar A1', description: 'Lantai 1, Dekat Jendela', price: 'Rp 850.000/bulan', status: 'available', tenant: null },
  { id: 'R002', name: 'Kamar B2', description: 'Penghuni: Budi Santoso', dueDate: '25 Okt', status: 'occupied', tenant: 'Budi Santoso' },
  { id: 'R003', name: 'Kamar C3', description: 'Lantai 2, Kamar Mandi Dalam', price: 'Rp 1.200.000/bulan', status: 'available', tenant: null },
  { id: 'R004', name: 'Kamar D4', description: 'Penghuni: Siti Aminah', dueDate: '05 Nov', status: 'occupied', tenant: 'Siti Aminah' },
  { id: 'R005', name: 'Kamar E5', description: 'Lantai 1, Balkon Pribadi', price: 'Rp 1.000.000/bulan', status: 'available', tenant: null },
  { id: 'R006', name: 'Kamar F6', description: 'Penghuni: Joko Susilo', dueDate: '10 Nov', status: 'occupied', tenant: 'Joko Susilo' },
  { id: 'R007', name: 'Kamar G7', description: 'Lantai 2, Pemandangan Kota', price: 'Rp 1.500.000/bulan', status: 'available', tenant: null },
  { id: 'R008', name: 'Kamar H8', description: 'Penghuni: Ani Indah', dueDate: '01 Des', status: 'occupied', tenant: 'Ani Indah' },
  { id: 'R009', name: 'Kamar I9', description: 'Lantai 3, Ukuran Besar', price: 'Rp 1.800.000/bulan', status: 'available', tenant: null },
  { id: 'R010', name: 'Kamar J10', description: 'Penghuni: Rina Dewi', dueDate: '15 Okt', status: 'occupied', tenant: 'Rina Dewi' },
  { id: 'R011', name: 'Kamar K11', description: 'Penghuni: Ahmad Fauzi', dueDate: '20 Nov', status: 'occupied', tenant: 'Ahmad Fauzi' },
  { id: 'R012', name: 'Kamar L12', description: 'Penghuni: Dian Pratiwi', dueDate: '30 Okt', status: 'occupied', tenant: 'Dian Pratiwi' },
  { id: 'R013', name: 'Kamar M13', description: 'Penghuni: Eko Cahyo', dueDate: '07 Des', status: 'occupied', tenant: 'Eko Cahyo' },
  { id: 'R014', name: 'Kamar N14', description: 'Penghuni: Fitriana Sari', dueDate: '22 Nov', status: 'occupied', tenant: 'Fitriana Sari' },
  { id: 'R015', name: 'Kamar O15', description: 'Penghuni: Gani Wibowo', dueDate: '03 Nov', status: 'occupied', tenant: 'Gani Wibowo' },
  { id: 'R016', name: 'Kamar P16', description: 'Penghuni: Hesti Rahayu', dueDate: '18 Okt', status: 'occupied', tenant: 'Hesti Rahayu' },
  { id: 'R017', name: 'Kamar Q17', description: 'Penghuni: Iwan Setiawan', dueDate: '28 Nov', status: 'occupied', tenant: 'Iwan Setiawan' },
  { id: 'R018', name: 'Kamar R18', description: 'Penghuni: Jihan Lestari', dueDate: '09 Nov', status: 'occupied', tenant: 'Jihan Lestari' },
  { id: 'R019', name: 'Kamar S19', description: 'Penghuni: Kiki Amelia', dueDate: '01 Nov', status: 'occupied', tenant: 'Kiki Amelia' },
  { id: 'R020', name: 'Kamar T20', description: 'Penghuni: Lukman Hakim', dueDate: '14 Des', status: 'occupied', tenant: 'Lukman Hakim' },
];

const penghuniList = document.getElementById("penghuniList");

dataKamar.forEach(kamar => {
  const card = document.createElement("div");
  card.className = "room-card";

  let content = `<h3>${kamar.name}</h3>`;

  if (kamar.status === "available") {
    content += `
      <p>Keterangan: Tersedia</p>
      <span class="status available">Tersedia</span>
    `;
  } else {
    content += `
      <p><strong>Penghuni:</strong> ${kamar.tenant}</p>
      <p><strong>Jatuh Tempo:</strong> ${kamar.dueDate}</p>
      <span class="status occupied">Terisi</span>
    `;
  }

  card.innerHTML = content;
  penghuniList.appendChild(card);
});
