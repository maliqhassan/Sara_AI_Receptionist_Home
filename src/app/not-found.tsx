import PageHero from "@/components/PageHero";
import { Magnetic } from "@/components/motion";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHero crumb="Not found" eyebrow="404" title="This page doesn't exist." highlight={["doesn't"]}
        intro="The link may be old or mistyped." />
      <section className="bg-paper py-16">
        <div className="container-x flex flex-wrap gap-3">
          <Magnetic variant="dark" href="/">Go to the home page</Magnetic>
          <Magnetic variant="ghost-light" href="/demo">Book a demo</Magnetic>
        </div>
      </section>
    </>
  );
}
