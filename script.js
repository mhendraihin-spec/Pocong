// script.js

function simpanData(){

  // Ambil data input
  const nik = document.getElementById("nik").value;
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const tglLahir = document.getElementById("tglLahir").value;
  const agama = document.getElementById("agama").value;

  // Ambil radio button jenis kelamin
  const jk = document.querySelector('input[name="jk"]:checked');

  // Validasi
  if(nik === "" || nama === "" || !jk || alamat === "" || tglLahir === "" || agama === ""){
    alert("Semua data wajib diisi!");
    return;
  }

  // Tampilkan hasil
  const hasil = document.getElementById("hasil");

  hasil.style.display = "block";

  hasil.innerHTML = `
    <h2>Data Registrasi</h2>

    <p><b>NIK:</b> ${nik}</p>
    <p><b>Nama:</b> ${nama}</p>
    <p><b>Jenis Kelamin:</b> ${jk.value}</p>
    <p><b>Alamat:</b> ${alamat}</p>
    <p><b>Tanggal Lahir:</b> ${tglLahir}</p>
    <p><b>Agama:</b> ${agama}</p>
  `;
}