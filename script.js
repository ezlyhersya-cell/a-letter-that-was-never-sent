
function openLetter() {
    const letter = document.querySelector(".letter");
    const flap = document.querySelector(".flap");
    const button = document.querySelector("#openButton");

    // Animasi kertas keluar dari amplop
    letter.style.transform = "translateY(-120px)";
    letter.style.transition = "1s ease";
    letter.style.zIndex = "4";

    // Animasi tutup amplop
    flap.style.transform = "rotateX(180deg)";
    flap.style.transformOrigin = "top";
    flap.style.transition = "1s ease";

    button.textContent = "Opening...";

    // Pindah ke halaman surat
    setTimeout(function() {
        document.querySelector("#envelopePage").classList.add("hidden");
        document.querySelector("#letterPage").classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 1300);
}


function backToEnvelope() {

    // Sembunyikan halaman surat
    document.querySelector("#letterPage").classList.add("hidden");

    // Tampilkan halaman amplop
    document.querySelector("#envelopePage").classList.remove("hidden");

    // Kembalikan posisi kertas
    const letter = document.querySelector(".letter");
    letter.style.transform = "translateY(0)";
    letter.style.zIndex = "1";

    // Tutup kembali bagian amplop
    const flap = document.querySelector(".flap");
    flap.style.transform = "rotateX(0deg)";

    // Kembalikan tombol awal
    const button = document.querySelector("#openButton");
    button.textContent = "Open My Letter";
    button.disabled = false;

    // Kembali ke bagian atas
    window.scrollTo(0, 0);
}
