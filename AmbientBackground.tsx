export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Light mode radial botanical pearl mesh */}
      <div
        className="absolute inset-0 dark:opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 15% 12%, #EFE3D3 0%, transparent 55%), radial-gradient(ellipse 75% 65% at 88% 18%, #DDE8DF 0%, transparent 55%), radial-gradient(ellipse 70% 60% at 52% 92%, #F1DCE2 0%, transparent 58%), radial-gradient(ellipse 65% 55% at 18% 78%, #CFE0D2 0%, transparent 55%), #F7F3EE',
        }}
      />
      {/* Dark mode espresso botanical mesh */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 18% 12%, rgba(47,82,64,0.38) 0%, transparent 58%), radial-gradient(ellipse 70% 55% at 85% 20%, rgba(216,182,126,0.16) 0%, transparent 55%), radial-gradient(ellipse 75% 60% at 50% 90%, rgba(142,75,98,0.22) 0%, transparent 60%), #12100F',
        }}
      />

      {/* Floating bokeh orbs */}
      <div className="animate-orb absolute -top-24 left-[12%] h-72 w-72 rounded-full bg-[#CFE0D2]/55 dark:bg-[#2F5240]/30 blur-3xl" />
      <div className="animate-orb-delayed absolute top-[32%] -right-20 h-80 w-80 rounded-full bg-[#EFE3D3]/70 dark:bg-[#D8B67E]/14 blur-3xl" />
      <div className="animate-orb-slow absolute -bottom-24 left-[28%] h-72 w-72 rounded-full bg-[#F1DCE2]/60 dark:bg-[#8E4B62]/20 blur-3xl" />

      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0 opacity-50" />
    </div>
  );
}
