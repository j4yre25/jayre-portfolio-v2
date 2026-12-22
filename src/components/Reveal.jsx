import AnimatedContent from "./reactbits/AnimatedContent/AnimatedContent";

// Section-level entrance: a short lift with a blur that clears as it settles.
export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <AnimatedContent distance={40} duration={0.9} blur={6} ease="power3.out" delay={delay} threshold={0.15} className={className}>
      {children}
    </AnimatedContent>
  );
}
