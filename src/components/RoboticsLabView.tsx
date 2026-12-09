import { useEffect, useState } from 'react';
import { Check, Copy, Cpu, Pause, Play, QrCode, RotateCcw, Volume2 } from 'lucide-react';
import { QrPayload } from '../types';
import roboticsImg from '../assets/images/module_robotics_lab_1796822332456.jpg';

interface RoboticsLabViewProps {
  onShareQr: (payload: QrPayload) => void;
}

type ProjectKey = 'traffic' | 'parking' | 'greenhouse';

export default function RoboticsLabView({ onShareQr }: RoboticsLabViewProps) {
  const [project, setProject] = useState<ProjectKey>('traffic');
  const [running, setRunning] = useState(true);
  const [trafficStep, setTrafficStep] = useState<0 | 1 | 2>(0); // 0: Kırmızı, 1: Sarı, 2: Yeşil
  const [pedestrianPressed, setPedestrianPressed] = useState(false);

  // Sensor inputs
  const [distanceCm, setDistanceCm] = useState(32);
  const [moisturePct, setMoisturePct] = useState(35);

  const [codeLang, setCodeLang] = useState<'arduino' | 'micropython'>('arduino');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!running || project !== 'traffic') return;
    const interval = setInterval(() => {
      setTrafficStep((prev) => {
        if (pedestrianPressed) {
          setPedestrianPressed(false);
          return 0;
        }
        return ((prev + 1) % 3) as 0 | 1 | 2;
      });
    }, 1600);
    return () => clearInterval(interval);
  }, [running, project, pedestrianPressed]);

  const parkingState =
    distanceCm < 20
      ? { level: 'TEHLİKE (< 20 cm)', red: true, yellow: false, green: false, buzzer: true }
      : distanceCm <= 50
      ? { level: 'DİKKAT (20–50 cm)', red: false, yellow: true, green: false, buzzer: false }
      : { level: 'GÜVENLİ (> 50 cm)', red: false, yellow: false, green: true, buzzer: false };

  const servoAngle = moisturePct < 40 ? 90 : 0; // 90 deg = Vana Açık (Sulama), 0 deg = Kapalı

  const codeMap: Record<ProjectKey, { arduino: string; micropython: string }> = {
    traffic: {
      arduino: `// Akıllı Trafik Lambası (Pin 2: Kırmızı, 3: Sarı, 4: Yeşil)
void setup() {
  pinMode(2, OUTPUT); pinMode(3, OUTPUT); pinMode(4, OUTPUT);
}
void loop() {
  digitalWrite(2, HIGH); digitalWrite(3, LOW); digitalWrite(4, LOW);
  delay(3000); // Kırmızı
  digitalWrite(2, LOW); digitalWrite(3, HIGH);
  delay(1000); // Sarı
  digitalWrite(3, LOW); digitalWrite(4, HIGH);
  delay(3000); // Yeşil
}`,
      micropython: `# MicroPython - Akıllı Trafik Lambası
from machine import Pin
import time

red, yellow, green = Pin(2, Pin.OUT), Pin(3, Pin.OUT), Pin(4, Pin.OUT)

while True:
    red.value(1); yellow.value(0); green.value(0)
    time.sleep(3)
    red.value(0); yellow.value(1)
    time.sleep(1)
    yellow.value(0); green.value(1)
    time.sleep(3)`,
    },
    parking: {
      arduino: `// HC-SR04 Park Sensörü ve Buzzer
const int trig = 9, echo = 10, redLed = 2, buzzer = 6;
void setup() {
  pinMode(trig, OUTPUT); pinMode(echo, INPUT);
  pinMode(redLed, OUTPUT); pinMode(buzzer, OUTPUT);
}
void loop() {
  digitalWrite(trig, HIGH); delayMicroseconds(10); digitalWrite(trig, LOW);
  int mesafe = pulseIn(echo, HIGH) * 0.034 / 2;
  if (mesafe < 20) {
    digitalWrite(redLed, HIGH); tone(buzzer, 1000, 150);
  } else {
    digitalWrite(redLed, LOW);
  }
  delay(150);
}`,
      micropython: `# MicroPython - Ultrasonik Park Uyarı Sistemi
from machine import Pin, PWM
import time

# Mesafe < 20 cm olduğunda uyarı üretir
def kontrol_et(mesafe_cm):
    if mesafe_cm < 20:
        print("TEHLİKE: Dur!", mesafe_cm, "cm")
        return "RED_BUZZER"
    elif mesafe_cm <= 50:
        return "YELLOW"
    return "GREEN"`,
    },
    greenhouse: {
      arduino: `// Akıllı Sera: Toprak Nemi ve Servo Vana
#include <Servo.h>
Servo vanaServo;
const int nemPin = A0;

void setup() {
  vanaServo.attach(5);
}
void loop() {
  int nem = map(analogRead(nemPin), 0, 1023, 0, 100);
  if (nem < 40) {
    vanaServo.write(90); // Vana Açık
  } else {
    vanaServo.write(0);  // Vana Kapalı
  }
  delay(500);
}`,
      micropython: `# MicroPython - Akıllı Sera Servo Otomasyonu
from machine import ADC, PWM, Pin
import time

nem_sensor = ADC(26)
servo = PWM(Pin(5), freq=50)

while True:
    nem_yuzde = int((nem_sensor.read_u16() / 65535) * 100)
    aci = 90 if nem_yuzde < 40 else 0
    print(f"Nem: %{nem_yuzde} -> Vana Açısı: {aci} derece")
    time.sleep(0.5)`,
    },
  };

  const activeCode = codeMap[project][codeLang];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Robotik Kodlama ve Sensör Laboratuvarı
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Donanım seti olmadan da Arduino ve MicroPython mantığını LED, HC-SR04 ultrasonik sensör ve servo motor üzerinde canlı test edin.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onShareQr({
              title: 'Robotik Kodlama Labı',
              subtitle: 'Trafik Lambası, Park Sensörü ve Akıllı Sera Simülatörü',
              url: `${window.location.origin}${window.location.pathname}#robotics`,
            })
          }
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <QrCode className="h-4 w-4" />
          <span>Labı QR Paylaş</span>
        </button>
      </div>

      {/* Project Selector */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
        {[
          { id: 'traffic', label: '1. Trafik Lambası Devresi' },
          { id: 'parking', label: '2. Ultrasonik Park Sensörü' },
          { id: 'greenhouse', label: '3. Akıllı Sera Servo Otomasyonu' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setProject(item.id as ProjectKey)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              project === item.id
                ? 'bg-blue-700 text-white'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Two-Zone Educational Sandbox Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Interactive Stage */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-700 dark:text-blue-400" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Sanal Breadboard ve Aktüatör Sahnesi
              </h2>
            </div>

            {project === 'traffic' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-700"
                >
                  {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{running ? 'Duraklat' : 'Başlat'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTrafficStep(0)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Sıfırla</span>
                </button>
              </div>
            )}
          </div>

          {/* Virtual Board Area */}
          <div className="rounded-xl border border-slate-200 bg-slate-950 p-6 text-white dark:border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs text-slate-400">
              <span className="font-mono">MCU: UNO-R3 · 5V DC</span>
              <span className="font-mono">
                {project === 'traffic'
                  ? 'PIN 2, 3, 4 OUTPUT'
                  : project === 'parking'
                  ? 'TRIG P9 · ECHO P10'
                  : 'ADC A0 · SERVO P5'}
              </span>
            </div>

            {project === 'traffic' && (
              <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
                {/* Traffic Light Housing */}
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-4">
                  <div
                    className={`h-14 w-14 rounded-full border-2 transition-all ${
                      trafficStep === 0
                        ? 'border-red-300 bg-red-500 shadow-[0_0_24px_rgba(239,68,68,0.8)]'
                        : 'border-slate-700 bg-red-950/50'
                    }`}
                    aria-label="Kırmızı LED"
                  />
                  <div
                    className={`h-14 w-14 rounded-full border-2 transition-all ${
                      trafficStep === 1
                        ? 'border-amber-200 bg-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.8)]'
                        : 'border-slate-700 bg-amber-950/40'
                    }`}
                    aria-label="Sarı LED"
                  />
                  <div
                    className={`h-14 w-14 rounded-full border-2 transition-all ${
                      trafficStep === 2
                        ? 'border-emerald-200 bg-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.8)]'
                        : 'border-slate-700 bg-emerald-950/40'
                    }`}
                    aria-label="Yeşil LED"
                  />
                </div>

                <div className="space-y-3 text-center sm:text-left">
                  <p className="text-xs text-slate-400">Aktif Sinyal Durumu</p>
                  <p className="font-display text-2xl font-bold">
                    {trafficStep === 0 ? 'DUR (Kırmızı)' : trafficStep === 1 ? 'HAZIRLAN (Sarı)' : 'GEÇ (Yeşil)'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPedestrianPressed(true)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    Yaya Geçidi Butonuna Bas
                  </button>
                  {pedestrianPressed && (
                    <p className="text-xs text-amber-300">
                      Yaya isteği alındı: Sonraki adımda kırmızı yanacak.
                    </p>
                  )}
                </div>
              </div>
            )}

            {project === 'parking' && (
              <div className="mt-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold ${
                        parkingState.red
                          ? 'border-red-300 bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.8)]'
                          : 'border-slate-700 bg-slate-900 text-slate-500'
                      }`}
                    >
                      K
                    </div>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold ${
                        parkingState.yellow
                          ? 'border-amber-200 bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.8)]'
                          : 'border-slate-700 bg-slate-900 text-slate-500'
                      }`}
                    >
                      S
                    </div>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold ${
                        parkingState.green
                          ? 'border-emerald-200 bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.8)]'
                          : 'border-slate-700 bg-slate-900 text-slate-500'
                      }`}
                    >
                      Y
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2">
                    <Volume2 className={`h-5 w-5 ${parkingState.buzzer ? 'text-red-400' : 'text-slate-600'}`} />
                    <span className="font-mono text-xs">
                      Buzzer: {parkingState.buzzer ? 'AKTİF (1000 Hz)' : 'SESSİZ'}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">HC-SR04 Engel Mesafesi</span>
                    <span className="font-mono font-bold tabular-nums text-sky-400">
                      {distanceCm} cm · {parkingState.level}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={150}
                    value={distanceCm}
                    onChange={(e) => setDistanceCm(Number(e.target.value))}
                    aria-label="Engel Mesafesi (cm)"
                    className="mt-3 w-full accent-sky-500"
                  />
                </div>
              </div>
            )}

            {project === 'greenhouse' && (
              <div className="mt-6 space-y-6">
                <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                  <div className="flex items-center gap-5">
                    {/* Servo Visual */}
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-slate-700 bg-slate-900">
                      <div
                        className="h-2 w-12 origin-left rounded-full bg-teal-400 transition-transform duration-300"
                        style={{
                          transform: `translateX(50%) rotate(${-servoAngle}deg)`,
                        }}
                      />
                      <div className="absolute h-4 w-4 rounded-full bg-white" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Servo Motor Açısı</p>
                      <p className="font-mono text-2xl font-bold tabular-nums text-teal-400">
                        {servoAngle}°
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-300">
                        {servoAngle === 90 ? 'Sulama Vanası AÇIK (Toprak Kuru)' : 'Sulama Vanası KAPALI (Nem Yeterli)'}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">Toprak Nem Sensörü (A0)</span>
                    <span className="font-mono font-bold tabular-nums text-teal-400">
                      %{moisturePct}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={moisturePct}
                    onChange={(e) => setMoisturePct(Number(e.target.value))}
                    aria-label="Toprak Nem Yüzdesi"
                    className="mt-3 w-full accent-teal-500"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src={roboticsImg}
              alt="Arduino Uno, HC-SR04 ultrasonik sensör ve breadboard bağlantısı"
              referrerPolicy="no-referrer"
              className="aspect-16/9 w-full object-cover"
            />
          </div>
        </div>

        {/* Right Code Deck */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Senkronize Kaynak Kodu
              </h2>
              <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setCodeLang('arduino')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    codeLang === 'arduino'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Arduino C++
                </button>
                <button
                  type="button"
                  onClick={() => setCodeLang('micropython')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    codeLang === 'micropython'
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  MicroPython
                </button>
              </div>
            </div>

            <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800">
              <code>{activeCode}</code>
            </pre>

            <button
              type="button"
              onClick={handleCopyCode}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Kod Kopyalandı' : 'Kodu Kopyala'}</span>
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <strong className="text-slate-900 dark:text-slate-200">Öğretmen İpucu:</strong> Öğrencilerden önce devredeki koşul eşik değerlerini (ör. 20 cm yerine 35 cm veya %40 nem yerine %55) değiştirerek nasıl tepki verileceğini tahmin etmelerini isteyin.
          </div>
        </div>
      </div>
    </div>
  );
}
