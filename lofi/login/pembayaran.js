const transaksi = [
  { kamar: 'Kamar B2', penghuni: 'Budi Santoso', jumlah: 'Rp 850.000', dueDate: '25 Okt', status: 'paid' },
  { kamar: 'Kamar D4', penghuni: 'Siti Aminah', jumlah: 'Rp 1.000.000', dueDate: '05 Nov', status: 'pending' },
  { kamar: 'Kamar J10', penghuni: 'Rina Dewi', jumlah: 'Rp 1.200.000', dueDate: '15 Okt', status: 'late' },
];

const container = document.getElementById("transactionList");

transaksi.forEach(trx => {
  const card = document.createElement("div");
  card.className = "transaction-card";
  card.innerHTML = `
    <h3>${trx.kamar} - ${trx.penghuni}</h3>
    <p>Jumlah: ${trx.jumlah}</p>
    <p>Jatuh Tempo: ${trx.dueDate}</p>
    <span class="status ${trx.status}">
      ${trx.status === 'paid' ? 'Lunas' : trx.status === 'pending' ? 'Menunggu' : 'Terlambat'}
    </span>
  `;
  container.appendChild(card);
});
