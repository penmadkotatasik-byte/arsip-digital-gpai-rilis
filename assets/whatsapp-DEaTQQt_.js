function A(a,e,n,t,u,m=""){if(!a)return"#";const r=`62${a.replace(/\D/g,"").replace(/^0|^62/,"")}`,s=`⚠️ *PENTING - UNTUK SEGERA DITINDAKLANJUTI* ⚠️

Assalamu'alaikum Wr. Wb.

Yth. Bapak/Ibu ${e||""}

Kami informasikan bahwa :
🧑🧒  Nama Guru  : ${e||""}
ℹ️ No Akun : ${n||""}
🌐 Satminkal : ${t||""}
✴️ Jenjang : ${u||""}

Belum menyelesaikan :
${m}

Mohon untuk segera menyelesaikan sebelum :
Tanggal :
Waktu :

Atas perhatian Bapak/Ibu kami ucapkan terima kasih.

Wassalamu'alaikum Wr. Wb.

ADMIN SIAGA KOTA TASIKMALAYA`;return`https://wa.me/${r}?text=${encodeURIComponent(s)}`}export{A as g};
