import {
  team1,
  team2,
  team3,
  team4,
  team5,
  team6,
  team7,
  team8,
} from "../../../../assets/Images";
import Team from "./Team";

const Teams = () => {
  return (
    <section className="pb-[126.45px]">
      <div className="border-y  border-[#FFFFFF0F] grid grid-cols-1 md:grid-cols-4 text-center ">
        <Team img={team1} />
        <Team img={team2} />
        <Team img={team3} />
        <Team img={team4} />
      </div>
      <div className="text-center text-xl md:text-4xl font-medium text-[var(--white)]">
        <p className="pt-16">Used by teams at Statsig, Deno, </p>
        <p className="pb-16">Dagster, Evidence and more.</p>
      </div>
      <div className="border-y border-[#FFFFFF0F] grid grid-cols-1 md:grid-cols-4 text-center">
        <Team img={team5} />
        <Team img={team6} />
        <Team img={team7} />
        <Team img={team8} />
      </div>
    </section>
  );
};

export default Teams;
