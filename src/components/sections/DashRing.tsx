/** L'anell discontinu taronja del «modelo de páginas» de Gestgroup. Decoració: mida i posició les posa el CSS. */
export function DashRing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={`dash-ring ${className ?? ""}`}>
      <circle cx="100" cy="100" r="98" />
    </svg>
  );
}
