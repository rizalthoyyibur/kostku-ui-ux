document.addEventListener('DOMContentLoaded', () => {
    const roomListElement = document.getElementById('roomList');
    const filterButtons = document.querySelectorAll('.filter-button');
    const availableRoomsElement = document.getElementById('availableRooms');
    const occupiedRoomsElement = document.getElementById('occupiedRooms');
    const totalRoomsElement = document.getElementById('totalRooms');

    const notifBtn = document.getElementById('notifBtn');
    const notifDropdown = document.getElementById('notifDropdown');

    // Data kamar contoh
    let rooms = [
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
    { id: 'R020', name: 'Kamar T20', description: 'Penghuni: Lukman Hakim', dueDate: '14 Des', status: 'occupied', tenant: 'Lukman Hakim' }
];


    // ==================
    // Fungsi NOTIFIKASI
    // ==================
    function generateNotifications() {
        const notifList = notifDropdown.querySelector('ul');
        notifList.innerHTML = ''; // kosongkan dulu

        const today = new Date();
        let notifCount = 0;

        rooms.forEach(room => {
            if (room.status === 'occupied' && room.dueDate) {
                // (contoh sederhana, cuma tampilkan semua dueDate tanpa hitung sisa hari)
                const li = document.createElement('li');
                li.textContent = `💰 ${room.tenant} (${room.name}) jatuh tempo ${room.dueDate}`;
                notifList.appendChild(li);
                notifCount++;
            }
        });

        if (notifCount === 0) {
            const li = document.createElement('li');
            li.textContent = 'Tidak ada notifikasi baru';
            notifList.appendChild(li);
        }
    }

    // Toggle dropdown notifikasi
    notifBtn.addEventListener('click', () => {
        notifDropdown.classList.toggle('active');
        generateNotifications(); // update isi setiap kali dibuka
    });

    // Tutup dropdown kalau klik luar
    document.addEventListener('click', (e) => {
        if (!notifBtn.contains(e.target) && !notifDropdown.contains(e.target)) {
            notifDropdown.classList.remove('active');
        }
    });

    // ==================
    // Fungsi Overview
    // ==================
    function updateOverview() {
        const availableCount = rooms.filter(room => room.status === 'available').length;
        const occupiedCount = rooms.filter(room => room.status === 'occupied').length;
        const totalCount = rooms.length;

        availableRoomsElement.textContent = availableCount;
        occupiedRoomsElement.textContent = occupiedCount;
        totalRoomsElement.textContent = totalCount;
    }

    // ==================
    // Render daftar kamar
    // ==================
    function renderRooms(filteredRooms) {
        roomListElement.innerHTML = '';
        if (filteredRooms.length === 0) {
            roomListElement.innerHTML = '<p style="text-align: center; color: var(--text-light); margin-top: 20px;">Tidak ada kamar yang sesuai.</p>';
            return;
        }

        filteredRooms.forEach(room => {
            const roomCard = document.createElement('div');
            roomCard.classList.add('room-card', room.status);
            roomCard.dataset.roomId = room.id;

            let detailsContent;
            if (room.status === 'available') {
                detailsContent = `<p>Harga: ${room.price}</p>`;
            } else {
                detailsContent = `<p>Jatuh Tempo: ${room.dueDate}</p>`;
            }

            roomCard.innerHTML = `
                <div class="room-header">
                    <h3>${room.name}</h3>
                    <span class="status ${room.status}">${room.status === 'available' ? 'Tersedia' : 'Terisi'}</span>
                </div>
                <p>${room.description}</p>
                <div class="room-details">
                    ${detailsContent}
                    <button class="action-button view-details" data-room-id="${room.id}">Lihat Detail</button>
                </div>
            `;
            roomListElement.appendChild(roomCard);
        });

        // Event untuk tombol detail
        document.querySelectorAll('.view-details').forEach(button => {
            button.addEventListener('click', (event) => {
                const roomId = event.target.dataset.roomId;
                alert(`Melihat detail kamar dengan ID: ${roomId}`);
            });
        });
    }

    // ==================
    // Filter kamar
    // ==================
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const statusFilter = button.dataset.status;
            let filteredRooms = (statusFilter === 'all') ? rooms : rooms.filter(r => r.status === statusFilter);
            renderRooms(filteredRooms);
        });
    });

    // Inisialisasi
    updateOverview();
    renderRooms(rooms);
});
