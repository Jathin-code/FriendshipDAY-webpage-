
'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Plane, QrCode } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode.react';

const airlineName = "FRIENDSHIP AIRLINES";

const boardingPassData = [
  {
    passenger: "Gauri Madam ji ❤️",
    flightNo: "FND-0825 (Friendship Day - 3 Aug 2025)",
    gate: "Laughter 7",
    seat: "Right next to Jathin ji (Forever Reserved)",
    departure: "Drama Central",
    arrival: "Lifelong Bonding 💞",
    boardingTime: "Every moment we text",
    flightClass: "Premium Emotional Support",
    baggage: "Unlimited Rants Allowed 🎒",
    qrText: "You are not just flying with Friendship Airlines... You ARE the reason this flight exists. P.S. Your smile? Cleared for takeoff. ☁️💖",
    color: {
      primary: 'bg-pink-600',
      secondary: 'bg-pink-100 dark:bg-pink-900/50',
      border: 'border-pink-600',
    },
  },
  {
    passenger: "Prasad Bhai 😎",
    flightNo: "ROAST-999 (Roast Service Express)",
    gate: "Chill Zone 420",
    seat: "Next to “Noise Control Panel” (but never used 😂)",
    departure: "Meme Base",
    arrival: "Loyalty Land",
    boardingTime: "As soon as Jathin needs backup 💪",
    flightClass: "Turbo Bro Mode 💯",
    baggage: "Carry-on Roasts & Unlimited Support",
    qrText: "Yo Prasad Bhai! Your loyalty got lifetime warranty. You're not just boarding a flight… You’re co-piloting this crazy ride. Now fasten your seatbelt — roast turbulence ahead. 😂🛫🔥",
    color: {
      primary: 'bg-blue-600',
      secondary: 'bg-blue-100 dark:bg-blue-900/50',
      border: 'border-blue-600',
    },
  },
];

const BoardingPassCard = ({ data }: { data: (typeof boardingPassData)[0] }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (!cardRef.current) return;

    toPng(cardRef.current, { 
      cacheBust: true, 
      pixelRatio: 2,
      style: {
        borderRadius: '0', // Ensure sharp corners for the PDF
      }
    })
    .then((dataUrl) => {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [cardRef.current!.offsetWidth, cardRef.current!.offsetHeight]
      });
      pdf.addImage(dataUrl, 'PNG', 0, 0, cardRef.current!.offsetWidth, cardRef.current!.offsetHeight);
      pdf.save(`boarding-pass-${data.passenger.split(' ')[0].toLowerCase()}.pdf`);
    })
    .catch((err) => {
      console.error('Failed to download boarding pass', err);
    });
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div ref={cardRef} className="w-full max-w-2xl bg-card text-card-foreground rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
        {/* Main Part */}
        <div className="flex-grow p-4 md:p-6 space-y-4">
          <div className={`p-3 text-white font-bold text-center text-lg rounded-t-lg ${data.color.primary}`}>
            <div className="flex items-center justify-center gap-3">
              <Plane /> <span>{airlineName}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Passenger</p>
              <p className="font-bold text-base truncate">{data.passenger}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Flight</p>
              <p className="font-semibold truncate">{data.flightNo}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Gate</p>
              <p className="font-semibold">{data.gate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Seat</p>
              <p className="font-semibold truncate">{data.seat}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Departure</p>
              <p className="font-semibold">{data.departure}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Arrival</p>
              <p className="font-semibold">{data.arrival}</p>
            </div>
             <div>
              <p className="text-xs text-muted-foreground">Boarding Time</p>
              <p className="font-semibold truncate">{data.boardingTime}</p>
            </div>
             <div>
              <p className="text-xs text-muted-foreground">Class</p>
              <p className="font-semibold truncate">{data.flightClass}</p>
            </div>
             <div className="col-span-2">
              <p className="text-xs text-muted-foreground">Baggage</p>
              <p className="font-semibold">{data.baggage}</p>
            </div>
          </div>
        </div>
        
        {/* Stub Part */}
        <div className={`w-full md:w-48 flex-shrink-0 p-4 md:border-l-2 border-dashed ${data.color.border} ${data.color.secondary} flex flex-col justify-between items-center text-center`}>
          <div className="w-full">
            <h3 className={`text-white font-bold text-center text-lg rounded-lg p-2 mb-4 ${data.color.primary}`}>BOARDING PASS</h3>
             <div>
              <p className="text-xs text-muted-foreground">Passenger</p>
              <p className="font-bold text-sm truncate">{data.passenger}</p>
            </div>
            <div className="mt-2">
              <p className="text-xs text-muted-foreground">Flight</p>
              <p className="font-semibold text-sm truncate">{data.flightNo}</p>
            </div>
          </div>
          <div className="p-2 bg-white rounded-lg">
            <QRCode value={data.qrText} size={100} level="H" />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Scan for a special message!</p>
        </div>
      </div>
      <Button onClick={handleDownload}>
        <Download className="mr-2 h-4 w-4" />
        Download Boarding Pass
      </Button>
    </div>
  );
};

export function BoardingPassSection() {
  return (
    <section id="boarding-pass" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <Plane className="w-16 h-16 text-primary" />
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Friendship Airlines
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Your ticket to a lifelong journey of laughter and loyalty.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-16">
          {boardingPassData.map((data, index) => (
            <BoardingPassCard key={index} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
}
