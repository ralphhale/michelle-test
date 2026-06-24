import { TeamMember } from "@/lib/teamData";
import TeamCard from "./TeamCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-10">
      {members.map((member, i) => (
        <ScrollReveal key={member.slug} delay={i * 0.06}>
          <TeamCard member={member} />
        </ScrollReveal>
      ))}
    </div>
  );
}
