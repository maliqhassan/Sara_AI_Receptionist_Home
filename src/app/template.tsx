// Page transition: a curtain wipes up and the page rises in (CSS only - see globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="page-curtain" aria-hidden="true" />
      <div className="page-enter">{children}</div>
    </>
  );
}
