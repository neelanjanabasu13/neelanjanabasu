import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ExternalLink, RotateCcw, Search, ShoppingCart, SquareMousePointer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { VineTendril } from "@/assets/motifs/Motifs";
import screenshot from "@/assets/amazon-add-to-cart.jpg";
import { advanceCartJourney, type JourneyMode, type JourneyStage } from "@/lib/cartJourney";

export function CartJourneyDemo() {
  const [mode, setMode] = useState<JourneyMode>("before");
  const [stage, setStage] = useState<JourneyStage>("search");
  const reducedMotion = useReducedMotion();
  const reset = () => setStage("search");
  const steps = mode === "before" ? ["Search", "Product page", "Cart"] : ["Search", "Cart"];
  const current = stage === "cart" ? steps.length - 1 : stage === "product" ? 1 : 0;

  return (
    <Dialog onOpenChange={(open) => { if (open) { setMode("before"); reset(); } }}>
      <DialogTrigger asChild>
        <Button size="icon" variant="default" className="absolute top-3 right-3 z-10 rounded-full shadow-md" aria-label="Try the Add to Cart before and after journey" title="Try the before and after journey">
          <SquareMousePointer />
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] overflow-y-auto p-5 sm:p-8">
        <DialogTitle className="pr-8 text-2xl leading-tight">Add to Cart on Search</DialogTitle>
        <DialogDescription>Before and after · Reconstructed journey</DialogDescription>
        <div role="tablist" aria-label="Shopping journey" className="flex gap-2 border-b border-border pb-3">
          {(["before", "after"] as const).map((value) => (
            <Button key={value} role="tab" aria-selected={mode === value} aria-controls="cart-journey-panel" id={`journey-${value}`} variant={mode === value ? "default" : "outline"} onClick={() => { setMode(value); reset(); }}>
              {value === "before" ? "Before" : "After"}
            </Button>
          ))}
          <Button variant="ghost" size="icon" className="ml-auto" onClick={reset} aria-label="Restart journey" title="Restart journey"><RotateCcw /></Button>
        </div>
        <div id="cart-journey-panel" role="tabpanel" aria-labelledby={`journey-${mode}`}>
          <ol className="flex items-center justify-between gap-2 mb-4" aria-label="Journey progress">
            {steps.map((step, index) => (
              <li key={step} aria-current={index === current ? "step" : undefined} className={`flex items-center gap-2 text-xs sm:text-sm ${index <= current ? "text-primary" : "text-muted-foreground"}`}>
                <span className={`grid size-6 shrink-0 place-items-center rounded-full border ${index <= current ? "border-primary bg-primary/10" : "border-border"}`}>{index < current ? <Check className="size-3" /> : index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className="relative border-y border-border py-6 pl-7 pr-2 min-h-48">
            <motion.div aria-hidden="true" className="absolute left-0 top-6 origin-center" animate={{ y: stage === "cart" ? 100 : stage === "product" ? 50 : 0 }} transition={{ duration: reducedMotion ? 0 : 0.5 }}>
              <div className="rotate-90"><VineTendril size={18} /></div>
            </motion.div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${mode}-${stage}`} initial={{ opacity: 0, x: reducedMotion ? 0 : 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reducedMotion ? 0 : -10 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
                <div className="flex items-center gap-3 text-foreground mb-4">
                  {stage === "cart" ? <ShoppingCart className="size-5 text-primary" /> : stage === "product" ? <ExternalLink className="size-5 text-primary" /> : <Search className="size-5 text-primary" />}
                  <h3 className="text-xl">{stage === "cart" ? "Added to cart" : stage === "product" ? "Product detail page" : "Search results"}</h3>
                </div>
                {stage === "cart" ? (
                  <p role="status" className="text-sm text-muted-foreground">{mode === "after" ? "Added directly from search results." : "Added after visiting the product detail page."}</p>
                ) : (
                  <Button onClick={() => setStage(advanceCartJourney(mode, stage))} variant={mode === "after" || stage === "product" ? "default" : "outline"}>
                    {mode === "before" && stage === "search" ? "Open product" : "Add to cart"}
                  </Button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <figure className="mt-4">
            <figcaption className="text-xs text-muted-foreground mb-2">Launched search experience</figcaption>
            <img src={screenshot} alt="Amazon search results with yellow Add to Cart buttons" className="w-full max-h-64 object-contain bg-secondary rounded-sm" />
          </figure>
        </div>
      </DialogContent>
    </Dialog>
  );
}