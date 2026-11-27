import React, { useEffect, useRef, useState } from "react";
import { MapPin, Calendar, Award, PhoneCall } from "lucide-react";
import { projects } from "../data/projectsData";

const referenceLetters = [
  {
    client: "Anset Group",
    file: "ANSET GROUP Reference Letter.png",
    thumbnail: "anset-group-reference-letter-preview.jpg",
  },
  {
    client: "Netcore",
    file: "NETCORE Reference Letter.png",
    thumbnail: "netcore-reference-letter-preview.jpg",
  },
  {
    client: "Stephano Integrated Services Ltd",
    file: "STEPHANO INTEGRATED SERVICES LTD Reference Letter.png",
    thumbnail: "stephano-integrated-services-reference-letter-preview.jpg",
  },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const letterDialog = useRef(null);

  useEffect(() => {
    if (selectedLetter) {
      letterDialog.current.showModal();
    }
  }, [selectedLetter]);

  const categories = [
    "All",
    "Estate Management",
    "Facility Operations",
    "Property Inspection & Refurbishment",
    "Maintenance & Landscaping",
    "Consultancy & Valuation",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/40">
              Portfolio & Track Record
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Selected Projects & Managed Facilities
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Explore our proven track record managing prime residential
              estates, commercial office hubs, full-scale property
              modernizations, and continuous utility operations across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-slate-100 border-b border-slate-200 py-6 sticky top-20 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm sm:text-base font-semibold transition ${
                  activeFilter === cat
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/90 text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-md backdrop-blur-xs">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700">
                      <MapPin className="w-4 h-4" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.scope}
                    </p>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-100">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-100 text-xs sm:text-sm text-emerald-950">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-800 mb-1">
                      <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Key Outcome</span>
                    </div>
                    <p className="leading-relaxed">{item.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="client-reference-letters"
        aria-labelledby="client-reference-letters-heading"
        className="scroll-mt-48 border-t border-slate-200 py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="client-reference-letters-heading"
            className="mb-6 sm:mb-8 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            Client Reference Letters
          </h2>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {referenceLetters.map((letter) => (
              <li
                key={letter.file}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="flex justify-center border-b border-slate-200 bg-slate-100 p-4">
                  <img
                    src={`/images/projects/${letter.thumbnail}`}
                    alt=""
                    width="420"
                    height="593"
                    loading="lazy"
                    className="h-48 w-auto rounded-sm border border-slate-200 bg-white shadow-sm"
                  />
                </div>
                <div className="flex flex-1 flex-col items-start gap-4 p-5 sm:p-6">
                  <h3 className="flex-1 text-lg font-bold text-slate-900">
                    {letter.client}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedLetter(letter)}
                    aria-haspopup="dialog"
                    aria-label={`View reference letter from ${letter.client}`}
                    className="inline-flex cursor-pointer items-center rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    View reference letter
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <dialog
        ref={letterDialog}
        aria-labelledby="reference-letter-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onClose={() => {
          setSelectedLetter(null);
          setIsZoomed(false);
        }}
        className="m-auto max-h-[90dvh] w-11/12 max-w-4xl flex-col overflow-hidden rounded-2xl bg-white p-0 text-slate-900 shadow-2xl open:flex backdrop:bg-slate-950/75"
      >
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-slate-200 px-4 py-3 sm:px-6">
          <h2 id="reference-letter-dialog-title" className="text-base font-bold sm:text-lg">
            {selectedLetter?.client} Reference Letter
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => letterDialog.current.close()}
              className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => setIsZoomed(!isZoomed)}
              className="cursor-pointer rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              {isZoomed ? "Zoom out" : "Zoom in"}
            </button>
          </div>
        </header>
        <div
          className="min-h-0 overflow-auto overscroll-contain bg-slate-100 p-2 sm:p-4"
          role="region"
          aria-label="Letter scan"
          tabIndex={0}
        >
          {selectedLetter && (
            <img
              src={`/images/projects/${encodeURIComponent(selectedLetter.file)}`}
              alt={`Scanned reference letter from ${selectedLetter.client}`}
              width="2491"
              height="3518"
              className={`mx-auto block h-auto w-full rounded-sm ${isZoomed ? "min-w-[64rem]" : ""}`}
            />
          )}
        </div>
      </dialog>

      {/* Projects Contact CTA */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Have a Residential Estate or Commercial Facility to Manage?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            Let our experienced facility directors conduct a preliminary site
            inspection and develop a tailored operational maintenance plan.
          </p>
          <div className="pt-2">
            <a
              href="tel:+2347034316633"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition shadow-sm"
            >
              <PhoneCall className="w-4 h-4 mr-2" />
              <span>Call +234 703 431 6633</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
