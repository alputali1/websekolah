// Fungsi menampilkan gambar popup di galeri
function tampilGambar(imgElement) {
    var popup = document.getElementById("popup");
    var popupImg = document.getElementById("popupImg");
    popup.style.display = "flex";
    popupImg.src = imgElement.src;
}

function tutupGambar() {
    document.getElementById("popup").style.display = "none";
}

// Validasi form kontak
function validasiForm() {
    var nama = document.getElementById("nama").value.trim();
    var email = document.getElementById("email").value.trim();
    var pesan = document.getElementById("pesan").value.trim();

    if (nama === "" || email === "" || pesan === "") {
        alert("Harap isi semua kolom sebelum mengirim!");
        return false;
    }

    var emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailRegex.test(email)) {
        alert("Masukkan alamat email yang valid!");
        return false;
    }

    alert("Pesan berhasil dikirim! Terima kasih, " + nama + ".");
    return true;
}
