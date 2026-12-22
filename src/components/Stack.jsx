import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";
import { stack } from "../data/profile";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <SectionHeader number="04" title="stack" />
      <div className="stack-groups">
        {stack.map((g, i) => (
          <FadeIn key={g.group} delay={i * 90} className="stack-group">
            <h3 className="stack-label">{g.group}</h3>
            <ul className="chip-list">
              {g.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
