
        //  Michael Ibnu: Baris ini digunakan untuk menjalankan kode JavaScript setelah seluruh elemen HTML selesai dimuat supaya elemen seperti display, statusImage, dan tombol-tombol bisa diakses dengan aman (tidak jalan sebelum elemen HTML-nya ada). 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Michael Ibnu: "const display" berhubungan dengan display yaitu layar kalkulator supaya JavaScript bisa mengubah isi layarnya, misalnya menambah angka atau menampilkan hasil. "const statusImage" berhubungan dengan gambar status kalkulator, sehingga JS bisa mengganti gambarnya (Normal, Success, Error). "const buttons" agar JavaScript bisa memberikan fungsi klik pada tiap tombol yang punya class btn-calc (querySelectorAll: mengambil banyak elemen sekaligus.)
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Michael Ibnu: untuk menyimpan tiga URL gambar yang dipakai sebagai indikator status kalkulator, yaitu  normal,  sukses, dan  error. Gambar-gambar ini nantinya akan ditampilkan sesuai kondisi perhitungan.
            const imgNormal = "https://placehold.co/400x100/FFD700/ffffff?text=Ready?"
            const imgSuccess = "https://placehold.co/400x100/0033cc/ffffff?text=Wow+Correct!";
            const imgError = "https://placehold.co/400x100/cc0000/ffffff?text=Try+Again+:("

            /**
              Michael Ibnu: JS conditional if else, untuk mengganti gambar status kalkulator berdasarkan kondisi tertentu. Jika parameternya success, gambar berubah ke gambar sukses. Jika error, gambar berubah menjadi gambar error.
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Michael Ibnu: mengembalikan gambar kalkulator ke kondisi normal. src diubah ke imgNormal untuk menampilkan gambar default, dan alt diisi “Status Kalkulator” sebagai teks alternatif jika gambar gagal
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Michael Ibnu: "display.value =;" Mengosongkan layar kalkulator jika sebelumnya ada angka atau tulisan “Error”, semuanya dihapus. lalu memanggil fungsi changeImage() untuk mengubah gambar status menjadi gambar normal lagi.
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Michael Ibnu: digunakan untuk menghapus satu karakter terakhir pada layar kalkulator. Ini dilakukan dengan memotong isi display menggunakan slice(0, -1) sehingga karakter paling belakang hilang. Seperti 'backspace' di keyboard
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Michael Ibnu: untuk menambahkan angka atau simbol ke layar kalkulator. Setiap kali tombol ditekan, nilai dari tombol tersebut disambungkan ke akhir isi display menggunakan += 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Michael Ibnu: Fungsi ini mengecek apakah input kosong, mengubah simbol persen agar bisa dihitung, menjalankan perhitungan menggunakan eval(), lalu menampilkan hasilnya. Jika terjadi error, fungsi akan menampilkan pesan “Error” dan mengganti gambar status kalkulator.
             */
            function calculateResult() {
                //  Michael Ibnu: mengecek apakah layar kalkulator kosong pakai "===" jika kosong, gambar status diubah menjadi error dengan changeImage('error'), lalu layar menampilkan teks “Kosong!” sebagai peringatan kepada si user.
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Michael Ibnu: setTimeout(clearDisplay, 1500) digunakan untuk membersihkan layar secara otomatis setelah 1,5 detik, sehingga user bisa melihat pesan “Kosong!” sebentar. return digunakan untuk menghentikan eksekusi fungsi calculateResult() agar perhitungan tidak dilanjutkan saat input kosong.
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Michael Ibnu: mengambil isi layar kalkulator dan menghitungnya menggunakan eval().
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Michael Ibnu: mengganti semua tanda persen (%) dengan dibagi 100 supaya bisa dihitung oleh JavaScript. dan /g itu berarti global, artinya mengganti semua persen yang muncul, bukan hanya satu.
                    ); 
                    
                    //  Michael Ibnu: isFinite() untuk mengecek apakah hasil perhitungan merupakan angka valid. Jika valid, maka hasil akan ditampilkan di layar. misal true kalau angka normal seperti 1,10,5,dll. false kalau bukan angka valid seperti hasil error pembagian 0, dll.
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Michael Ibnu: menampilkan gambar sukses sebagai tanda bahwa perhitungan berhasil.
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Michael Ibnu: digunakan untuk mengganti gambar status kalkulator menjadi tampilan error.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Michael Ibnu: melakukan perulangan untuk setiap tombol di kalkulator. Lalu setiap tombol diberi event klik agar bisa digunakan. Ketika tombol ditekan, nilainya diambil dari data-value untuk diproses oleh kalkulator.
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Michael Ibnu: untuk mengecek tombol apa yang ditekan dan menentukan aksi yang sesuai. Pada case 'C', artinya jika tombol C ditekan, program akan menjalankan perintah untuk menghapus seluruh tampilan kalkulator.
                    switch(value) {
                        case 'C':
                            //  Michael Ibnu: aksi dari case C untuk menghapus seluruh tampilan kalkulator saat tombol C ditekan. break dipakai untuk menghentikan proses di case tersebut agar tidak lanjut ke case lain.
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Michael Ibnu: menghapus satu karakter terakhir pada layar kalkulator. break digunakan untuk menghentikan eksekusi
                            deleteLastChar();
                            break;
                        case '=':
                            //  Michael Ibnu: calculateResult() untuk menghitung hasil dari matematika yang dimasukkan.
                            calculateResult();
                            break;
                        default:
                            //  Michael Ibnu: Jika sebelumnya gambar status menunjukkan sukses atau error, layar dibersihkan terlebih dahulu. Setelah itu nilai tombol akan ditambahkan ke layar dengan appendToDisplay(value).
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Michael Ibnu:
            document.addEventListener('keydown', (e) => {  //  Michael Ibnu: kalkulator bisa dipakai bukan hanya klik mouse, tapi juga pakai keyboard
                const key = e.key; //  Michael Ibnu: ambil tombol apa yang ditekan user misal +, 1, enter, 

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') { //Michael Ibnu: kalau tombol keyboard yang ditekan adalah angka (0–9) atau operasi matematika maka masukan ke kalkulator
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay(); // Michael Ibnu: kalau sebelumnya hasil terakhir adalah sukses atau error, maka layar dibersihkan dulu sebelum ngetik angka baru.
                    }
                    appendToDisplay(key); // Michael Ibnu: masukkan karakter yang ditekan ke layar kalkulator.
                    e.preventDefault(); // Michael Ibnu: mencegah aksi default browser (biar nggak ada efek lain waktu tombol ditekan).
                } else if (key === 'Enter' || key === '=') { // Michael Ibnu: kalau user menekan Enter atau = di keyboard, kalkulator langsung menghitung.
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') { // Michael Ibnu: tombol Backspace di keyboard digunakan untuk menghapus 1 karakter terakhir.
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') { // Michael Ibnu: tombol Escape atau huruf 'c' bisa dipakai untuk clear layar (hapus semua).
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    