import MobileStickyCta from "./MobileStickyCta";

export default function HomePageLayout({ children }) {
  return (
    <div className="snap-root relative overflow-x-hidden">
      {children}
      <MobileStickyCta />
      <div className="h-[4.5rem] lg:hidden" aria-hidden />
    </div>
  );
}
