
import { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const features = [
    {
      icon: "📋",
      title: "Task Management",
      description:
        "Create, organize and manage all your daily tasks in one place.",
    },
    {
      icon: "📊",
      title: "Track Progress",
      description:
        "Monitor your work progress and stay focused on your goals.",
    },
    {
      icon: "🤝",
      title: "Team Collaboration",
      description:
        "Work together, share updates and keep your team connected.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-2xl font-extrabold text-blue-600">
            TaskFlow.
          </h1>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg border px-3 py-2 text-xl md:hidden"
          >
            {isOpen ? "✕" : "☰"}
          </button>

          <a
            href="#get-started"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="fixed left-0 top-[80px] z-30 w-full border-t border-slate-100 bg-white p-5 shadow-md md:hidden">
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-slate-700"
          >
            Home
          </a>

          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-slate-700"
          >
            Features
          </a>

          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-slate-700"
          >
            About
          </a>
        </div>
      )}

      {/* Hero */}
      <section
        id="home"
        className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-24 text-center"
      >
        <div className="mx-auto max-w-4xl">
          <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm">
            ✨ Your productivity partner
          </span>

          <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Organize Your Tasks.
            <span className="block text-blue-600">
              Achieve More.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
            Simplify your workflow, manage your daily activities
            and achieve your goals with a smarter way to work.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#get-started"
              className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Get Started →
            </a>

            <a
              href="#features"
              className="rounded-lg border border-slate-200 bg-white px-8 py-3.5 font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold text-blue-600">OUR FEATURES</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Everything you need to stay productive
            </h2>
            <p className="mt-4 text-slate-500">
              Simple tools to make your everyday work easier.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-semibold text-blue-600">WORK SMARTER</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              Make every day more organized.
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              TaskFlow helps you bring your tasks and goals together.
              Spend less time managing work and more time making progress.
            </p>

            <ul className="mt-6 space-y-4 text-slate-600">
              <li>✓ Easy task organization</li>
              <li>✓ Simple progress tracking</li>
              <li>✓ Clean and user-friendly interface</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl md:p-12">
            <p className="text-sm font-medium text-blue-100">
              YOUR DAILY WORKSPACE
            </p>
            <h3 className="mt-5 text-3xl font-bold">
              Stay focused. Keep growing.
            </h3>
            <p className="mt-4 leading-7 text-blue-100">
              Turn your plans into progress with a clear and organized
              workflow.
            </p>

            <div className="mt-8 rounded-xl bg-white/15 p-5">
              <p className="text-sm text-blue-100">Today's goal</p>
              <p className="mt-2 text-xl font-bold">
                Make progress every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Ready to organize your work?
          </h2>
          <p className="mt-4 text-slate-500">
            Start building better habits and make your work more productive.
          </p>
          <a
            href="#home"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Let's Get Started →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-slate-50 px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <h2 className="text-xl font-bold text-blue-600">TaskFlow.</h2>
          <p className="text-sm text-slate-500">
            © 2026 TaskFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
