function bukaUndangan(){

    const cover = document.getElementById("cover");

    const music =
    document.getElementById("bgMusic");

    music.play();

    cover.style.opacity = "0";

    setTimeout(() => {
        cover.style.display = "none";
    }, 1000);
}

const targetDate = new Date("December 12, 2026 00:00:00");

setInterval(function(){

    const now = new Date();

    const diff = targetDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diff % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (diff % (1000 * 60))
        / 1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);

function konfirmasiRSVP(){

    const form = document.querySelector(".rsvp-form");

    document.getElementById("pesan").innerHTML =
    "Terima kasih atas konfirmasinya ❤️";

    form.reset();
}

function copyRekening(id){

    const rekening =
    document.getElementById(id).innerText;

    navigator.clipboard.writeText(rekening);

    alert("Nomor rekening berhasil disalin");
}

function revealSections(){

    const reveals =
    document.querySelectorAll(".reveal");

    reveals.forEach(section => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        section.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            section.classList.add("active");
        }
    });
}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();

function bukaFoto(element){

    document.getElementById("lightbox").style.display =
    "flex";

    document.getElementById("lightbox-img").src =
    element.src;
}

function tutupFoto(){

    document.getElementById("lightbox").style.display =
    "none";
}
function toggleMusic(){

    const music =
    document.getElementById("bgMusic");

    const btn =
    document.getElementById("musicBtn");

    if(music.paused){

        music.play();

        btn.innerHTML = "🎵";

    }else{

        music.pause();

        btn.innerHTML = "🔇";
    }
}

function kirimUcapan(){

    const nama =
    document.getElementById("namaUcapan").value;

    const ucapan =
    document.getElementById("isiUcapan").value;

    if(nama === "" || ucapan === ""){

        alert("Silakan isi nama dan ucapan");

        return;
    }

    const daftar =
    document.getElementById("daftarUcapan");

    daftar.innerHTML += `

        <div class="ucapan-card">

            <h4>${nama}</h4>

            <p>${ucapan}</p>

        </div>

    `;

    document.getElementById("namaUcapan").value = "";

    document.getElementById("isiUcapan").value = "";
}