export default function WolverineClaws() {
  return (
    <div className="fixed top-4 right-4 w-40 h-40 opacity-15 transform rotate-12 pointer-events-none z-0 animate-slash">
         <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 200"
            className="w-full h-full"
        >
            <g stroke="hsl(var(--accent))" strokeWidth="15" strokeLinecap="round">
                <path d="M 50 10 L 10 150" transform="rotate(10)" />
                <path d="M 100 10 L 60 150" transform="rotate(10)" />
                <path d="M 150 10 L 110 150" transform="rotate(10)" />
            </g>
        </svg>
    </div>
  );
}
