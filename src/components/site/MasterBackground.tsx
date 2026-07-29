import emeraldCanvas from "@/assets/Social_baug_bg.png";

export function MasterBackground() {
  return (
    <div
      className="master-background"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -999,
        pointerEvents: "none",
        backgroundImage: `url(${emeraldCanvas})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
