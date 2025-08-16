import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Accordion from "./components/Accordion";
import TableOfContents from "./components/TableOfContents";
import BackToTopButton from "./components/BackToTopButton";
import { policyData } from "./PolicyData";

function App() {
  const [lastUpdated] = useState(
    new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  );
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: light)"
    ).matches;
    if (prefersDark) {
      document.documentElement.classList.add("light");
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold mb-4 font-sans text-light-readable">
          Privacy Policy
        </h1>

       {/* ——— NEW TEAM CREDITS BANNER AS LIST ——— */}
<div className="mb-6">
  <p className="text-lg font-semibold mb-2">
    Crafted with ❤️ by our unstoppable Pyramyst squad:
  </p>
  <ul className="list-disc list-inside space-y-1">
    <li>
      <a
        href="https://www.linkedin.com/in/alianr"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Ali An Nuur
      </a>
    </li>
        <li>
      <a
        href="https://www.linkedin.com/in/muhamadgatots"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Muhamad Gatot Supiadin
      </a>
    </li>
    <li>
      <a
        href="https://www.linkedin.com/in/naelafauzul"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Naela Fauzul Muna
      </a>
    </li>
    <li>
      <a
        href="https://www.linkedin.com/in/monnicadewiseba"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Monica Dewi Seba
      </a>
    </li>
    <li>
      <a
        href="https://www.linkedin.com/in/danialhamdani"
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Danial Hamdani
      </a>
    </li>
  </ul>
</div>


        <p className="mb-8 text-light-secondary">Last Updated: {lastUpdated}</p>

        <div className="lg:flex lg:space-x-8">
          <aside className="lg:w-1/4 mb-8 lg:mb-0">
            <TableOfContents
              sections={policyData}
              activeSection={activeSection}
              setActiveSection={setActiveSection}
            />
          </aside>
          <div className="lg:w-3/4">
            {policyData.map((section, index) => (
              <Accordion
                key={index}
                id={section.id}
                title={section.title}
                content={section.content}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}

export default App;
