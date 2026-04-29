document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;

    document.getElementById("hasil").innerHTML = `
        <div class="success-card">
            <h3>Pendaftaran Berhasil!</h3>
            <p> Terima kasih , <b>${nama}</b> Telah mendaftar di Tech Conference 2026.</p>
            <span class="sub">Kami akan mengirim informasi selanjutnya ke email kamu !.</span>
        </div>
    `;

    this.reset();
});
