import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { 
  Timer, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  AlertCircle 
} from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
  difficulty: 'gampang' | 'sulit';
}

const QUESTIONS: Question[] = [
  { id: 1, text: 'Hukum Newton I berbunyi bahwa benda yang diam akan tetap diam dan benda yang bergerak lurus beraturan akan tetap bergerak lurus beraturan jika tidak ada...', options: ['Gaya luar yang bekerja', 'Massa benda', 'Percepatan gravitasi', 'Gesekan udara'], correct: 0, difficulty: 'gampang' },
  { id: 2, text: 'Siapakah presiden pertama Indonesia?', options: ['Bung Hatta', 'Soeharto', 'Ir. Soekarno', 'BJ Habibie'], correct: 2, difficulty: 'gampang' },
  { id: 3, text: 'Apa fungsi utama dari RAM pada komputer?', options: ['Penyimpanan data permanen', 'Penyimpanan data sementara', 'Mengolah grafis', 'Menghubungkan jaringan'], correct: 1, difficulty: 'gampang' },
  { id: 4, text: 'Berapakah hasil dari 25% dari 200?', options: ['40', '50', '60', '75'], correct: 1, difficulty: 'gampang' },
  { id: 5, text: 'Apa ibukota dari Provinsi Banten?', options: ['Tangerang', 'Serang', 'Cilegon', 'Pandeglang'], correct: 1, difficulty: 'gampang' },
  { id: 6, text: 'Jika sebuah mobil menempuh jarak 120 km dalam waktu 2 jam, berapakah kecepatan rata-ratanya?', options: ['40 km/jam', '50 km/jam', '60 km/jam', '70 km/jam'], correct: 2, difficulty: 'gampang' },
  { id: 7, text: 'Siapakah penemu bola lampu pijar?', options: ['Isaac Newton', 'Thomas Alva Edison', 'Albert Einstein', 'Nikola Tesla'], correct: 1, difficulty: 'gampang' },
  { id: 8, text: 'Zat apa yang memberikan warna hijau pada tumbuhan?', options: ['Klorofil', 'Melanin', 'Karoten', 'Antosianin'], correct: 0, difficulty: 'gampang' },
  { id: 9, text: 'Apa kepanjangan dari TCP/IP?', options: ['Text Control Protocol', 'Transmission Control Protocol', 'Transfer Control Protocol', 'Technic Control Protocol'], correct: 1, difficulty: 'gampang' },
  { id: 10, text: 'Siapakah pencipta lagu kebangsaan Indonesia Raya?', options: ['WR Supratman', 'C Simanjuntak', 'Ismail Marzuki', 'Ibu Sud'], correct: 0, difficulty: 'gampang' },
  { id: 11, text: 'Jika f(x) = 2x^2 + 3x - 5, berapakah nilai f(2)?', options: ['7', '9', '11', '13'], correct: 1, difficulty: 'sulit' },
  { id: 12, text: 'Alat ukur yang digunakan untuk mengukur hambatan listrik adalah...', options: ['Amperemeter', 'Voltmeter', 'Ohmmeter', 'Wattmeter'], correct: 2, difficulty: 'gampang' },
  { id: 13, text: 'Negara manakah yang pernah menjajah Indonesia paling lama?', options: ['Jepang', 'Inggris', 'Portugis', 'Belanda'], correct: 3, difficulty: 'gampang' },
  { id: 14, text: 'Apa yang dimaksud dengan revolusi industri 4.0?', options: ['Penemuan mesin uap', 'Produksi massal elektrik', 'Teknologi internet dan otomatisasi', 'Sistem siber-fisik dan AI'], correct: 3, difficulty: 'sulit' },
  { id: 15, text: 'Konfigurasi elektron dari atom dengan nomor atom 11 (Natrium) adalah...', options: ['2, 8, 1', '2, 8, 2', '2, 7, 2', '2, 9'], correct: 0, difficulty: 'sulit' },
  { id: 16, text: 'Siapakah penulis novel "Laskar Pelangi"?', options: ['Pramoedya Ananta Toer', 'Andrea Hirata', 'Tere Liye', 'Habiburrahman El Shirazy'], correct: 1, difficulty: 'gampang' },
  { id: 17, text: 'Berapakah kecepatan cahaya di ruang hampa?', options: ['300.000 km/detik', '150.000 km/detik', '500.000 km/detik', '1.000.000 km/detik'], correct: 0, difficulty: 'sulit' },
  { id: 18, text: 'Apa peran Ribosom di dalam sel?', options: ['Menyimpan energi', 'Sintesis protein', 'Transportasi zat', 'Pencernaan intrasel'], correct: 1, difficulty: 'sulit' },
  { id: 19, text: 'Tangerang Selatan diresmikan sebagai kota otonom pada tahun?', options: ['2006', '2007', '2008', '2009'], correct: 2, difficulty: 'sulit' },
  { id: 20, text: 'Dalam pemrograman, tanda "==" biasanya digunakan untuk...', options: ['Penugasan (Assignment)', 'Perbandingan (Equality)', 'Penjumlahan', 'Pembagian'], correct: 1, difficulty: 'gampang' },
  { id: 21, text: 'Manakah dari berikut ini yang merupakan bahasa pemrograman tingkat rendah?', options: ['C++', 'Python', 'Assembly', 'Java'], correct: 2, difficulty: 'sulit' },
  { id: 22, text: 'Gunung tertinggi di Pulau Jawa adalah...', options: ['Gunung Merapi', 'Gunung Semeru', 'Gunung Slamet', 'Gunung Gede'], correct: 1, difficulty: 'gampang' },
  { id: 23, text: 'Siapakah Gubernur Jenderal Hindia Belanda yang menerapkan sistem tanam paksa?', options: ['Daendels', 'Van den Bosch', 'Raffles', 'Jan Pieterszoon Coen'], correct: 1, difficulty: 'sulit' },
  { id: 24, text: 'Hasil dari log 100 adalah...', options: ['1', '2', '3', '10'], correct: 1, difficulty: 'gampang' },
  { id: 25, text: 'Unsur kimia dengan lambang Au adalah...', options: ['Perak', 'Aluminium', 'Emas', 'Tembaga'], correct: 2, difficulty: 'gampang' },
  { id: 26, text: 'Berikut ini adalah komponen utama motherboard, kecuali...', options: ['Socket CPU', 'Slot RAM', 'Hardisk', 'Chipset'], correct: 2, difficulty: 'gampang' },
  { id: 27, text: 'Berapakah jumlah provinsi di Indonesia saat ini (per 2024)?', options: ['34', '36', '38', '40'], correct: 2, difficulty: 'sulit' },
  { id: 28, text: 'Apa fungsi dari perintah "git push" dalam Git?', options: ['Mengunduh kode', 'Mengatur konfigurasi', 'Mengirim perubahan ke server remote', 'Menghapus repository'], correct: 2, difficulty: 'gampang' },
  { id: 29, text: 'Matriks yang memiliki jumlah baris dan kolom yang sama disebut...', options: ['Matriks Identitas', 'Matriks Persegi', 'Matriks Diagonal', 'Matriks Nol'], correct: 1, difficulty: 'gampang' },
  { id: 30, text: 'Berapakah turunan pertama dari y = x^3?', options: ['3x', '2x^2', '3x^2', 'x^2'], correct: 2, difficulty: 'sulit' },
];

export default function Exam() {
  const { user } = useAuth();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  useEffect(() => {
    if (timeLeft > 0 && !isFinished) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      finishExam();
    }
  }, [timeLeft, isFinished]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelect = (optionIdx: number) => {
    setAnswers(prev => ({ ...prev, [QUESTIONS[currentIdx].id]: optionIdx }));
  };

  const finishExam = () => {
    let totalCorrect = 0;
    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.correct) totalCorrect++;
    });
    const finalScore = (totalCorrect / QUESTIONS.length) * 100;
    setScore(finalScore);
    setIsFinished(true);
  };

  if (isFinished) {
    const passed = score >= 50;
    return (
      <div className="max-w-2xl mx-auto text-center space-y-8 bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100">
        <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${passed ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
          <CheckCircle2 size={48} />
        </div>
        <div>
          <h2 className="text-3xl font-black mb-2">Ujian Selesai!</h2>
          <p className="text-slate-500 font-medium">Terima kasih telah mengerjakan ujian dengan jujur.</p>
        </div>
        
        <div className="bg-slate-50 p-8 rounded-[2rem]">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Skor Akhir</p>
          <h3 className={`text-7xl font-black ${passed ? 'text-emerald-500' : 'text-red-500'}`}>{score.toFixed(1)}</h3>
          <p className={`mt-4 font-black uppercase text-xs tracking-widest px-4 py-2 rounded-full inline-block ${passed ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
            {passed ? 'Lulus (KM 50)' : 'Tidak Lulus'}
          </p>
        </div>

        <button 
          onClick={() => window.location.href = '/app'}
          className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dark transition-colors"
        >
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const q = QUESTIONS[currentIdx];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Ujian Online Dasar</h2>
          <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Siswa: {user?.name} • {user?.jurusan}</p>
        </div>
        <div className="flex items-center gap-3 bg-red-50 text-primary px-6 py-3 rounded-2xl border border-red-100">
          <Timer size={20} />
          <span className="font-black text-xl tabular-nums">{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <motion.div 
            key={q.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm min-h-[400px] flex flex-col"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full text-slate-500">
                Soal {currentIdx + 1} of {QUESTIONS.length}
              </span>
              <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${q.difficulty === 'sulit' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                {q.difficulty}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-10 leading-relaxed">{q.text}</h3>
            
            <div className="grid grid-cols-1 gap-4 mt-auto">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-bold flex items-center justify-between group ${
                    answers[q.id] === i 
                      ? 'border-primary bg-red-50 text-primary' 
                      : 'border-slate-100 bg-white hover:border-slate-200 text-slate-600'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs ${answers[q.id] === i ? 'bg-primary text-white' : 'bg-slate-100 group-hover:bg-slate-200'}`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </span>
                  {answers[q.id] === i && <CheckCircle2 size={20} />}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="flex justify-between items-center bg-white p-4 rounded-3xl border border-slate-100">
            <button 
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-slate-500 hover:bg-slate-50 disabled:opacity-30"
            >
              <ChevronLeft size={20} /> Sebelumnya
            </button>
            {currentIdx === QUESTIONS.length - 1 ? (
              <button 
                onClick={finishExam}
                className="px-10 py-3 bg-emerald-500 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-100 hover:scale-105 active:scale-95 transition-transform"
              >
                Selesaikan Ujian
              </button>
            ) : (
              <button 
                onClick={() => setCurrentIdx(prev => Math.min(QUESTIONS.length - 1, prev + 1))}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-red-100 hover:scale-105 active:scale-95 transition-transform"
              >
                Selanjutnya <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Navigasi Soal</h4>
            <div className="grid grid-cols-4 gap-2">
              {QUESTIONS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`aspect-square rounded-xl text-[10px] font-black border-2 transition-all ${
                    currentIdx === i ? 'border-primary bg-primary text-white' : 
                    answers[QUESTIONS[i].id] !== undefined ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-slate-50 border-transparent text-slate-400'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-amber-50 border border-amber-100 p-6 rounded-[2rem]">
            <div className="flex items-center gap-2 text-amber-700 mb-2">
              <AlertCircle size={16} />
              <span className="text-xs font-black uppercase tracking-widest">Peringatan</span>
            </div>
            <p className="text-[10px] text-amber-800/70 font-medium leading-relaxed">
              Dilarang membuka tab lain saat ujian berlangsung. Jawaban akan tersimpan secara otomatis setiap kali Anda menekan pilihan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
