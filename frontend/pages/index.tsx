// pages/index.tsx or any other component
import React from "react";
import { Button } from "@/blueprint/components/blueprint/Button/Button";

export default function Home() {
  const handleClick = () => {
    console.log("Button clicked");
  };

  return (
    <main className="min-h-screen">
      <Button text="Click Me" color="primary" onClick={handleClick} />
    </main>
  );
}
