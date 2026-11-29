import { useEffect, useRef } from "react";
import { MapPin, Phone, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function WelcomePopup() {
  const dialogRef = useRef(null);
  const { key } = useLocation();

  useEffect(() => {
    const dialog = dialogRef.current;
    const openPopup = () => {
      if (!dialog.open) dialog.showModal();
    };
    const reopenOnRestore = (event) => {
      if (event.persisted) openPopup();
    };

    openPopup();
    window.addEventListener("pageshow", reopenOnRestore);
    return () => window.removeEventListener("pageshow", reopenOnRestore);
  }, [key]);

  const closePopup = () => dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="welcome-popup-title"
      aria-describedby="welcome-popup-description"
      onClick={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
      className="m-auto max-h-[90dvh] w-11/12 max-w-xl overflow-auto overscroll-contain rounded-2xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/75"
    >
      <div>
        <figure className="relative bg-slate-100">
          <img
            src="/images/corporate/eniolajun-office-illustration.jpg"
            alt="Compact office exterior with the Eniolajun Global Integrated Services Ltd sign by the entrance"
            width="1400"
            height="700"
            className="h-32 w-full object-cover object-[center_40%] sm:h-44"
          />
          <figcaption className="absolute bottom-3 left-3 rounded bg-slate-950/85 px-2 py-1 text-xs font-medium text-white">
            Port-Harcourt
          </figcaption>
          <button
            type="button"
            onClick={closePopup}
            aria-label="Close welcome popup"
            className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-slate-900 shadow-sm transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </figure>

        <div className="space-y-4 p-5 sm:p-8">
          <h2
            id="welcome-popup-title"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Welcome to Eniolajun Global Integrated Services Ltd
          </h2>
          <p
            id="welcome-popup-description"
            className="text-base text-slate-700"
          >
            We provide estate management, facility operations, and property
            consultancy for residential and commercial properties across
            Nigeria.
          </p>

          <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <p>
                <strong>Head office</strong>
                <br />
                No. 12 Liberty Drive, off Alcon Road, Woji, Port Harcourt,
                Rivers State, Nigeria.
              </p>
            </div>
            <a
              href="tel:+2349133493380"
              className="inline-flex items-center gap-2 font-semibold text-emerald-800 hover:underline"
            >
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              +234 913 349 3380
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              onClick={closePopup}
              className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Contact us
            </Link>
            <button
              type="button"
              onClick={closePopup}
              className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Continue browsing
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
