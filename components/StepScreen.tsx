import { mocks } from "@/components/mocks";
import { ProductFrame } from "@/components/ProductFrame";
import { screens, type howItWorks } from "@/content/site";

/** Product visual for one step of the walkthrough. */
export function StepScreen({ step, className }: { step: (typeof howItWorks.steps)[number]; className?: string }) {
  const Mock = mocks[step.screen];
  return (
    <ProductFrame screen={screens[step.screen]} className={className}>
      <Mock />
    </ProductFrame>
  );
}
