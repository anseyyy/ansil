"use client";

import HomeBanner from "@/components/home/HomeBanner";
import ProjectGrid from "./projects/componet/ProjectGrid";

export default function Home() {
  return (
    <div>
      <HomeBanner />

      <section className="w-full bg-[#0a0a0a] text-white py-20 md:py-28">
        <ProjectGrid limit={3} showViewAll />
      </section>
    </div>
  );
}
