import { DailyQuote } from '../types';

export const DAILY_QUOTES: DailyQuote[] = [
  {
    id: 'q1',
    text: 'Hayatta en hakiki mürşit ilimdir, fendir.',
    author: 'Mustafa Kemal Atatürk',
    theme: 'Bilim ve Aydınlanma',
  },
  {
    id: 'q2',
    text: 'Bir bilgisayarı programlamayı öğrenmek, size nasıl düşüneceğinizi öğretir.',
    author: 'Steve Jobs',
    theme: 'Algoritmik Düşünme',
  },
  {
    id: 'q3',
    text: 'Başarı zekâdan çok çabaya ve meraka bağlıdır; çalışmaya devam eden kazanır.',
    author: 'Prof. Dr. Aziz Sancar',
    theme: 'Azim ve Bilim',
  },
  {
    id: 'q4',
    text: 'Analitik motor sadece sayıları değil, müzik ve semboller gibi her türlü bilgiyi işleyebilir.',
    author: 'Ada Lovelace',
    theme: 'İlk Programcı Vizyonu',
  },
  {
    id: 'q5',
    text: 'Bazen hiç kimsenin hayal edemediği şeyleri, kimsenin beklemediği kişiler başarır.',
    author: 'Alan Turing',
    theme: 'Bilgisayar Bilimi',
  },
  {
    id: 'q6',
    text: 'Eğitim, dünyanın değiştirmek için kullanabileceğiniz en güçlü silahtır.',
    author: 'Nelson Mandela',
    theme: 'Eğitim Gücü',
  },
  {
    id: 'q7',
    text: 'İlim ilim bilmektir, ilim kendin bilmektir; sen kendini bilmezsin, ya nice okumaktır.',
    author: 'Yunus Emre',
    theme: 'İrfan ve Öğrenme',
  },
  {
    id: 'q8',
    text: 'Hata yapmayan insan yeni bir şey denememiş demektir; kodlamada her hata bir öğretmendir.',
    author: 'Grace Hopper',
    theme: 'Hata Ayıklama ve Cesaret',
  },
  {
    id: 'q9',
    text: 'Teknolojiyi tüketen değil, üreten ve yönlendiren nesiller geleceği inşa eder.',
    author: 'Bilişim Öğretmenleri Manifestosu',
    theme: 'Üreten Türkiye',
  },
  {
    id: 'q10',
    text: 'Yapay zekâ bir araçtır; ona anlam, etik ve vicdan katan insan aklıdır.',
    author: 'Çağdaş Eğitim Yaklaşımı',
    theme: 'Teknoloji Etiği',
  },
  {
    id: 'q11',
    text: 'Her karmaşık problem, küçük ve yönetilebilir parçalara bölündüğünde çözülebilir.',
    author: 'Descartes',
    theme: 'Ayrıştırma Becerisi',
  },
  {
    id: 'q12',
    text: 'Dün akıllıydım, dünyayı değiştirmek istedim; bugün bilgeyim, kendimi değiştiriyorum.',
    author: 'Mevlânâ Celâleddîn-i Rûmî',
    theme: 'Kişisel Gelişim',
  },
  {
    id: 'q13',
    text: 'Bilim, insanlığın ortak mirasıdır; paylaşıldıkça büyür ve değer kazanır.',
    author: 'Cahit Arf',
    theme: 'Matematik ve Bilim',
  },
  {
    id: 'q14',
    text: 'Gelecek, bugünden öğrenmeye ve üretmeye başlayanlara aittir.',
    author: 'Malcolm X',
    theme: 'Gelecek Tasarımı',
  },
];

export function getTodayQuote(): DailyQuote {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
}
