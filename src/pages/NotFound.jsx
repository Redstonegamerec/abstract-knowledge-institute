import CTAButton from "../components/CTAButton";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Abstract Knowledge Institute"
        description="The requested page could not be found on the Abstract Knowledge Institute website."
      />
      <section className="site-container grid min-h-[72vh] place-items-center pt-28 text-center">
        <div className="max-w-xl">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-gold">404</p>
          <h1 className="mt-4 text-4xl font-black text-navy sm:text-5xl">This page is not available.</h1>
          <p className="mt-5 text-base leading-8 text-steel">
            The route may have changed. Head back to the home page and continue from there.
          </p>
          <div className="mt-8">
            <CTAButton href="/">Go Home</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
