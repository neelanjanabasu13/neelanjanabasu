import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { VineTendril } from "@/assets/motifs/Motifs";
import { Slider } from "@/components/ui/slider";
import beforeImage from "@/assets/amazon-search-before.png.asset.json";
import afterImage from "@/assets/amazon-add-to-cart.jpg";

export function CartImageComparison() {
  const [position, setPosition] = useState(50);
  return (
    <figure className="mt-4">
      <figcaption className="flex justify-between text-xs text-muted-foreground mb-2">
        <span>Before · Reconstructed</span><span>After · Launched</span>
      </figcaption>
      <div className="relative mx-auto w-full max-w-64 aspect-[886/1920] overflow-hidden rounded-sm border border-border"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          const bounds = event.currentTarget.getBoundingClientRect();
          setPosition(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100)));
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          setPosition(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100)));
        }}
        style={{ touchAction: "pan-y" }}>
        <img src={afterImage} alt="Launched Amazon search with yellow Add to basket buttons" draggable={false} className="absolute inset-0 h-full w-full" />
        <img src={beforeImage.url} alt="Reconstructed earlier Amazon search with Add to basket buttons removed" draggable={false} className="absolute inset-0 h-full w-full" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />
        <div aria-hidden="true" className="absolute inset-y-0 w-px bg-primary pointer-events-none" style={{ left: `${position}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-primary bg-background text-primary shadow-md"><MoveHorizontal className="size-4" /></span>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rotate-90"><VineTendril size={18} /></span>
        </div>
      </div>
      <Slider className="mx-auto mt-4 max-w-64" value={[position]} min={0} max={100} step={1} onValueChange={([value]) => setPosition(value ?? 50)} aria-label="Before and after image comparison" />
    </figure>
  );
}