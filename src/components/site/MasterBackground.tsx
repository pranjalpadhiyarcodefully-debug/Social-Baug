import { useState, useEffect } from "react";
import emeraldCanvas from "@/assets/Social_baug_bg.png";

export function MasterBackground() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = emeraldCanvas;
    img.onload = () => setIsLoaded(true);
  }, []);

  return (
    <div
      className="master-background"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -999,
        pointerEvents: "none",
        backgroundImage: isLoaded ? `url(${emeraldCanvas})` : "none",
        backgroundColor: isLoaded ? "transparent" : "#0F2D22",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        willChange: "transform",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transition: "background-image 0.5s ease-in-out",
      }}
    />
  );
}
