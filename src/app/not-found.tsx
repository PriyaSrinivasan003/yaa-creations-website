import { Button, PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="pb-3">
      <PageHero eyebrow="404" title="We couldn't find that page" text="It may have moved during our redesign.">
        <Button href="/" variant="warm">Back to home</Button>
      </PageHero>
    </div>
  );
}
