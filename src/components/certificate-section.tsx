'use client';
import { Award, CheckCircle, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./ui/button";
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { useRef } from "react";

const recipients = [
  { name: "Gauri (Madam ji)", traits: ["Certified Soulwarrior", "Chief Emotion Officer (CEO)", "Heart of Diamond"] },
  { name: "Prasad bhai", traits: ["Ultimate Supporter", "Mood Booster-in-Chief", "Problem Solver, Roast Deliverer"] },
];

export function CertificateSection() {
  const certificateRef = useRef<HTMLDivElement>(null);

  const downloadCertificate = () => {
    if (certificateRef.current === null) {
      return;
    }

    const element = certificateRef.current;
    const originalBg = element.style.background;
    element.style.background = 'linear-gradient(to bottom right, #fffbeb, #fef3c7, #fed7aa)';
    
    toPng(element, { 
      cacheBust: true,
      backgroundColor: '#fdf6ec',
      pixelRatio: 2,
    })
      .then((dataUrl) => {
        const pdf = new jsPDF('landscape', 'px', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        const width = element.offsetWidth;
        const height = element.offsetHeight;
        const ratio = width / height;
        
        let imgWidth = pdfWidth;
        let imgHeight = pdfWidth / ratio;

        if (imgHeight > pdfHeight) {
            imgHeight = pdfHeight;
            imgWidth = pdfHeight * ratio;
        }

        const x = (pdfWidth - imgWidth) / 2;
        const y = (pdfHeight - imgHeight) / 2;

        pdf.addImage(dataUrl, 'PNG', x, y, imgWidth, imgHeight);
        pdf.save('friendship-certificate.pdf');

        if(certificateRef.current) {
          certificateRef.current.style.background = originalBg;
        }
      })
      .catch((err) => {
        console.error('Failed to download certificate', err);
        if(certificateRef.current) {
          certificateRef.current.style.background = originalBg;
        }
      });
  };

  return (
    <section id="certificate" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Digital Certificate of "Ride or Die" Status
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            An official declaration of an unbreakable bond.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div ref={certificateRef}>
            <Card className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-100 border-2 border-amber-400 shadow-2xl shadow-amber-500/20 rounded-2xl">
              <CardHeader className="text-center space-y-4">
                <div className="flex justify-center">
                  <Award className="w-20 h-20 text-amber-500" strokeWidth={1.5} />
                </div>
                <CardTitle className="font-headline text-4xl text-amber-800">
                  Certificate of Friendship
                </CardTitle>
                <p className="text-lg text-amber-700">This certificate is proudly awarded to</p>
              </CardHeader>
              <CardContent className="px-6 md:px-12 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {recipients.map((recipient) => (
                    <div key={recipient.name} className="text-center p-4 bg-white/50 rounded-lg border border-amber-200">
                      <h3 className="text-2xl font-headline font-bold text-primary mb-2">{recipient.name}</h3>
                      <ul className="space-y-1">
                        {recipient.traits.map(trait => (
                          <li key={trait} className="flex items-center justify-center gap-2 text-charcoal/80">
                            <CheckCircle className="w-4 h-4 text-emerald-green"/>
                            <span>{trait}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-dashed border-amber-400 my-8"></div>

                <div className="text-center">
                  <p className="text-lg font-semibold text-charcoal mb-2">Signed and Sealed,</p>
                  <p className="font-headline text-2xl text-primary tracking-wider">
                    Approved by: Jathin ji, The CEO of Best Friendship
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 flex justify-center">
            <Button onClick={downloadCertificate}>
              <Download className="mr-2 h-4 w-4" />
              Download as PDF
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
