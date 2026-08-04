import { useEffect, useState } from "react";
import KoshaWebsite from "./components/KoshaWebsite";
import KoshaPortal from "./components/KoshaPortal";
import KoshaAdminDigest from "./components/KoshaAdminDigest";

const views = {
  website: { label: "Website", component: KoshaWebsite },
  portal: { label: "Customer Portal", component: KoshaPortal },
  admin: { label: "Digest & Admin", component: KoshaAdminDigest },
};

function getInitialView() {
  const view = new URLSearchParams(window.location.search).get("view");
  return views[view] ? view : "website";
}

export default function App() {
  const [view, setView] = useState(getInitialView);
  const ActiveView = views[view].component;

  useEffect(() => {
    const url = new URL(window.location.href);
    if (view === "website") url.searchParams.delete("view");
    else url.searchParams.set("view", view);
    window.history.replaceState({}, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  return (
    <>
      <div className="kosha-project-switcher" aria-label="Kosha application sections">
        <strong>Kosha</strong>
        <div>
          {Object.entries(views).map(([key, item]) => (
            <button
              key={key}
              type="button"
              className={view === key ? "active" : ""}
              onClick={() => setView(key)}
            >
              {item.label}
            </button>
          ))}
          <a href="/brochure.html" target="_blank" rel="noreferrer">Brochure</a>
        </div>
      </div>
      <div className="kosha-project-content">
        <ActiveView />
      </div>
    </>
  );
}
