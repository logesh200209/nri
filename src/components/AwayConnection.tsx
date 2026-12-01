import React from "react";
import { ShieldCheck, Heart, BellRing, Coins } from "lucide-react";
import { pageUrl } from "../links";
import Photo from "./Photo";

export default function AwayConnection() {
  const connectionPoints = [
    {
      id: "safety",
      title: "Absolute Safety Watch",
      description: "Stop worrying about unlawful occupation, local disputes, or building damage. Our weekly visually documented visits keep locks tight and perimeters safe.",
      icon: ShieldCheck,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      id: "updates",
      title: "Real-Time Video Logs",
      description: "Receive HD structural videos and reports directly on WhatsApp. Inspect your living room walls, roofs, terrace, and main entries straight from your phone.",
      icon: BellRing,
      color: "text-gold-700",
      bgColor: "bg-gold-50",
    },
    {
      id: "value",
      title: "Preserving Inherent Wealth",
      description: "Indian monsoons and humidity cause critical dampness, wall plaster damage, and pipe corrosion. We catch issues early, keeping structural resell value supreme.",
      icon: Coins,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      id: "family",
      title: "Local Heritage Care",
      description: "We look after your ancestral home, keeping gardens clear, water lines purged, and prayer rooms tidy. We honor the place of your roots with humble care.",
      icon: Heart,
      color: "text-rose-600",
      bgColor: "bg-rose-50",
    },
  ];

  return (
    <section id="about" className="bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">

          {/* Left Side: Emotional Trust Image */}
          <div className="relative lg:col-span-5" id="away-left-image-block">
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl shadow-navy-950/15">
              <Photo
                src="images/stock/about-home-exterior"
                widths={[480, 800]}
                sizes="(min-width: 1024px) 40vw, 90vw"
                alt="A modern house with a lit swimming pool at dusk"
                className="aspect-[4/5] h-auto w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay shading gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"></div>

              {/* Floating review card in absolute layer */}
              <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-2xl bg-white/95 p-5 text-left shadow-xl backdrop-blur-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
                  AR
                </div>
                <div>
                  <p className="text-sm italic leading-snug text-slate-600">"Knowing Jai Hind inspects my villa weekly saved me from major plumbing flood damage during last year's monsoon."</p>
                  <p className="mt-1.5 text-sm font-semibold text-navy-900">Ananth R., New York (NRI owner)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Heartwarming copy + Trust points lists */}
          <div className="flex flex-col justify-center text-left lg:col-span-7" id="away-right-content-cols">
            <span className="eyebrow">Keeping roots safe &amp; sound</span>
            <h2 className="section-title mt-4">
              When you are away,{" "}
              <span className="font-accent text-gold-700">we protect your homeland heritage.</span>
            </h2>
            <p className="section-lead mt-6">
              Living miles away from India shouldn't mean staying in constant worry about your real estate assets. Whether it is tenant management, property wear & tear, security encroachment, or local tax coordination, Jai Hind NRI Properties acts as your trusted and objective local representative. We promise regular updates, clear prices and careful work.
            </p>

            {/* Structured Points list */}
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {connectionPoints.map((point) => {
                const IconComp = point.icon;
                return (
                  <div key={point.id} className="flex flex-col gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${point.bgColor}`}>
                      <IconComp className={`h-5 w-5 ${point.color}`} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-navy-950">
                      {point.title}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-600">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Micro action checklist call to action */}
            <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:flex-row sm:items-center">
              <span className="text-base font-medium text-navy-900">
                We organize video consultations custom scheduled of US & Gulf time zones
              </span>
              <a
                href={pageUrl("contact")}
                className="btn btn-sm shrink-0 bg-navy-950 text-white hover:bg-navy-900"
              >
                Learn action protocols
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
