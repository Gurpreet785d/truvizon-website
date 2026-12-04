import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="hero-gradient on-brand grid min-h-[80svh] place-items-center rounded-[28px] px-6 pt-28 text-center text-white sm:rounded-[40px]">
        <div>
          <p className="font-display text-[120px] font-extrabold leading-none tracking-[-0.06em] sm:text-[180px]">404</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] sm:text-5xl">This page took a different direction.</h1>
          <div className="mt-10"><Button href="/" variant="light">Back to home</Button></div>
        </div>
      </div>
      <div className="h-16" />
    </section>
  );
}
