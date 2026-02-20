import { Button } from "@/components/ui/button";
import WebH2 from "@/components/web/typography/h2";
import Image from "next/image";

interface LoginSelectionProps {
  onSelectOption?: (option: 'praxisverwaltung' | 'videosprechstunde' | 'fragebogen') => void;
}

export default function LoginSelectionScreen({ onSelectOption }: LoginSelectionProps) {
  const handleOptionClick = (option: 'praxisverwaltung' | 'videosprechstunde' | 'fragebogen') => {
    onSelectOption?.(option);
  };

  return (
    <section className="relative min-h-screen overflow-hidden pb-16 md:pb-24 bg-background">
      {/* Main content */}
      {/* Main content */}
      <div className="container mx-auto px-4 pt-12 md:pt-20 pb-8 md:pb-12">
        <div className="max-w-lg mx-auto text-center space-y-8">
          {/* Main question */}
          <WebH2 className="text-2xl md:text-3xl font-medium text-center text-foreground">
            Wo möchten Sie sich anmelden?
          </WebH2>
          
          {/* Option buttons container with big box */}
          <div className="w-full max-w-md mx-auto p-8 border border-gray-200 rounded-lg shadow-sm">
            <div className="flex flex-col gap-4">
              <Button
                variant="secondary"
                size="lg"
                className="w-full h-14 text-base font-normal bg-muted hover:bg-gray-200 text-gray-800 border-0"
                onClick={() => handleOptionClick('praxisverwaltung')}
              >
                Praxisverwaltung
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                className="w-full h-14 text-base font-normal bg-muted hover:bg-gray-200 text-gray-800 border-0"
                onClick={() => handleOptionClick('videosprechstunde')}
              >
                Videosprechstunde
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                className="w-full h-14 text-base font-normal bg-muted hover:bg-gray-200 text-gray-800 border-0"
                onClick={() => handleOptionClick('fragebogen')}
              >
                Fragebogen
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Illustration at bottom */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 w-full max-w-sm md:max-w-md lg:max-w-lg z-0">
        <div className="px-4">
          <img
            src="/assets/images/illustration.svg"
            alt="Healthcare illustration"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}