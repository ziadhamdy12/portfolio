import { skillGroups } from "@/lib/site";
import { Reveal } from "./Reveal";

export function SkillGroups() {
  return (
    <div className="skill-groups">
      {skillGroups.map((group, i) => (
        <Reveal key={group.title} delay={(i % 3) * 80}>
          <div className="skill-group">
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
