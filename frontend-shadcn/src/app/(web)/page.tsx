import { Button } from "@/components/ui/button";
import WebH1 from "@/components/web/typography/h1";
import WebH3 from "@/components/web/typography/h3";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden pb-16 md:pb-24">
        {/* Main content area - responsive spacing */}
        <div className="container mx-auto px-4 pt-8 md:pt-16 pb-8 md:pb-12">
          <div className="max-w-4xl mx-auto text-center space-y-4 md:space-y-6">
            {/* Main heading */}
            <WebH1 variant="hero" className="text-center">
              <span className="text-muted-foreground">
                Verwalten, Dokumentieren, Abrechnen.
              </span>
              <br />
              <span className="text-primary">
                Alles in einem.
              </span>
            </WebH1>
            
            {/* Subtitle */}
            <WebH3 variant="description" className="mx-auto max-w-md md:max-w-md">
              Psymax ist das Praxisverwaltungssystem, mit dem einfach und schnell alle administrativen Aufgaben erledigt werden können.
            </WebH3>
            
            {/* CTA Button */}
            <div className="flex justify-center pt-4 md:pt-6">
              <Link href="/login">
              <Button size="default" className="font-medium">
                Anmelden
              </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Illustration positioned closer to button */}
        <div className="absolute md:bottom-12 left-1/2 transform -translate-x-1/2 w-full max-w-sm md:max-w-md lg:max-w-lg z-0">
          <div className="px-4">
            <img
              src="/assets/images/illustration.svg"
              alt="Illustration"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}