'use client';
import { useRef } from 'react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { Button } from './ui/button';
import { Download, ShieldCheck } from 'lucide-react';

const warrantyData = [
  {
    name: 'Gauri (Madam ji)',
    emoji: '🎀',
    covers: [
      'Meltdowns',
      'Mood Swings',
      'Emotional Breakdowns',
      'Random 3 AM Reels',
      'Rants longer than K-dramas',
      'Drama that deserves an Emmy',
    ],
    features: [
      'Built-in kindness',
      'Red-heart energy 💖',
      'Extra dose of "Jathin ji humari suno" 😂',
    ],
    validUntil: 'Forever + ∞ Unlimited Days',
    borderColor: 'border-pink-300',
    bgColor: 'bg-pink-50',
    titleColor: 'text-pink-600',
    shadowColor: 'shadow-pink-500/20'
  },
  {
    name: 'Prasad bhai',
    emoji: '🤝',
    covers: [
      'Unlimited Funny Jokes 😂',
      'Loud but Loyal Mode™ 🔊',
      'Friendship Therapy Sessions 🛋️',
      'Emergency Backup Support 💪',
      'Gussa + Guts Combo Pack 😤❤️',
      'Loyalty Patches Pre-Installed 🫡',
      'Auto-response to “Bro, mood off...”',
    ],
    features: [
        'On-demand Chilla Meter 🚨',
        'Roast You, Hug Later™ Feature 🫂'
    ],
    validUntil: 'Jab tak dosti mein spice hai 🌶️',
    borderColor: 'border-blue-300',
    bgColor: 'bg-blue-50',
    titleColor: 'text-blue-600',
    shadowColor: 'shadow-blue-500/20'
  },
];

const WarrantyCard = ({ data, onDownload }: { data: (typeof warrantyData)[0], onDownload: () => void }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleDownload = () => {
    if (cardRef.current === null) return;

    const element = cardRef.current;
    const originalBg = element.style.background;
    element.style.background = data.bgColor;

    toPng(element, { cacheBust: true, pixelRatio: 2, backgroundColor: '#ffffff' })
      .then((dataUrl) => {
        const pdf = new jsPDF('portrait', 'px', 'a5');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        const width = element.offsetWidth;
        const height = element.offsetHeight;
        const ratio = width / height;

        let imgWidth = pdfWidth - 20; // with margin
        let imgHeight = imgWidth / ratio;

        if (imgHeight > pdfHeight) {
            imgHeight = pdfHeight - 20;
            imgWidth = imgHeight * ratio;
        }

        const x = (pdfWidth - imgWidth) / 2;
        const y = (pdfHeight - imgHeight) / 2;

        pdf.addImage(dataUrl, 'PNG', x, y, imgWidth, imgHeight);
        pdf.save(`friendship-warranty-${data.name.toLowerCase().replace(/\s/g, '-')}.pdf`);

        element.style.background = originalBg;
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
        element.style.background = originalBg;
      });
  };

  return (
    <div className="flex flex-col items-center">
        <div ref={cardRef} className={`w-full max-w-md p-6 rounded-2xl border-2 ${data.borderColor} ${data.bgColor} ${data.shadowColor} shadow-xl font-mono text-charcoal`}>
            <div className={`text-center mb-4 pb-2 border-b-2 ${data.borderColor} border-dashed`}>
                <h3 className={`text-2xl font-bold ${data.titleColor}`}>{data.emoji} FRIENDSHIP WARRANTY CARD {data.emoji}</h3>
            </div>
            <div className="space-y-3 text-sm">
                <p><span className="font-bold">👤 Name:</span> {data.name}</p>
                <p><span className="font-bold">🧾 Warranty:</span> Lifetime</p>
                <div>
                    <p className="font-bold">💌 Covers:</p>
                    <ul className="list-disc list-inside pl-4">
                        {data.covers.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <div>
                    <p className="font-bold">📦 {data.name.includes('Gauri') ? 'Special Features' : 'Add-Ons'}:</p>
                    <ul className="list-disc list-inside pl-4">
                        {data.features.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <p className="pt-2 mt-2 border-t border-dashed ${data.borderColor}"><span className="font-bold">🧾 Issued By:</span> Jathin Enterprises™ 💼</p>
                <p><span className="font-bold">🕰️ Valid Until:</span> {data.validUntil}</p>
            </div>
        </div>
        <Button onClick={handleDownload} className="mt-6">
            <Download className="mr-2 h-4 w-4" />
            Download Warranty
        </Button>
    </div>
  );
};


export function WarrantySection() {
    return (
        <section id="warranty" className="w-full py-16 md:py-24 lg:py-32 bg-secondary/20">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <ShieldCheck className="w-16 h-16 text-primary" />
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
                        Personal Friendship Warranty
                    </h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Because our bond is officially certified and guaranteed.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {warrantyData.map((data, index) => (
                        <WarrantyCard key={index} data={data} onDownload={() => {}} />
                    ))}
                </div>
            </div>
        </section>
    );
}
