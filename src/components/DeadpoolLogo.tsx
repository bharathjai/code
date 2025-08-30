export default function DeadpoolLogo() {
  return (
    <div className="fixed bottom-4 left-4 w-40 h-40 opacity-15 transform -rotate-12 pointer-events-none z-0 animate-float">
        <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        >
            <circle cx="100" cy="100" r="95" fill="hsl(var(--primary))" stroke="black" strokeWidth="5" />
            <path d="M 60 40 C 30 90, 30 110, 60 160 C 90 110, 90 90, 60 40 Z" fill="black" />
            <path d="M 140 40 C 170 90, 170 110, 140 160 C 110 110, 110 90, 140 40 Z" fill="black" />
        </svg>
    </div>
  );
}
