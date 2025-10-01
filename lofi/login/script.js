document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Mencegah form untuk refresh halaman

        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');

        const username = usernameInput.value;
        const password = passwordInput.value;

        // Validasi sederhana (Anda bisa menambahkan validasi yang lebih kompleks)
        if (username === '' || password === '') {
            alert('Username dan Password tidak boleh kosong!');
            return;
        }

        // Di sini Anda akan mengirim data login ke server (misalnya menggunakan fetch API)
        // Untuk contoh ini, kita hanya akan menampilkan pesan sukses
        console.log('Username:', username);
        console.log('Password:', password);

        // Contoh simulasi login berhasil
        if (username === 'admin' && password === 'admin123') {
            alert('Login Berhasil! Selamat datang, ' + username + '!');
            // Redirect ke halaman dashboard atau halaman utama aplikasi
            window.location.href = 'home_index.html'; // Contoh redirect
        } else {
            alert('Login Gagal! Username atau Password salah.');
        }

        // Anda juga bisa mereset form setelah submit
        // loginForm.reset();
    });
});