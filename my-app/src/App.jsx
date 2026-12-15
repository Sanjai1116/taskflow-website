
import { useEffect, useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const showAllElements = () => {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      showAllElements();
      return;
    }

    let observer;

    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
            } else {
              entry.target.classList.remove("is-visible");
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -30px 0px",
        }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });
    } catch (error) {
      showAllElements();
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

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

  const galleryItems = [
    {
      number: "01",
      title: "Task Dashboard",
      description:
        "Get a clear overview of your tasks and daily activities.",
      icon: "📊",
      label: "Dashboard Preview",
      color: "from-blue-500 to-indigo-600",
    },
    {
      number: "02",
      title: "Task Organization",
      description:
        "Keep your work organized with a simple task management view.",
      icon: "📝",
      label: "Task Management",
      color: "from-indigo-500 to-purple-600",
    },
    {
      number: "03",
      title: "Progress Tracking",
      description:
        "Review your progress and stay on track with your goals.",
      icon: "📈",
      label: "Progress Overview",
      color: "from-cyan-500 to-blue-600",
    },
    {
      number: "04",
      title: "Team Collaboration",
      description:
        "Keep your team connected and make working together easier.",
      icon: "👥",
      label: "Team Workspace",
      color: "from-violet-500 to-indigo-600",
    },
  ];

  const handleContactSubmit = (event) => {
    event.preventDefault();
    alert(
      "Thank you for contacting TaskFlow! This is a demo form and is not connected to a message service yet."
    );
    event.target.reset();
  };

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
            <a href="#home" className="nav-link transition hover:text-blue-600">
              Home
            </a>
            <a href="#features" className="nav-link transition hover:text-blue-600">
              Features
            </a>
            <a href="#about" className="nav-link transition hover:text-blue-600">
              About
            </a>
            <a href="#gallery" className="nav-link transition hover:text-blue-600">
              Gallery
            </a>
            <a href="#contact" className="nav-link transition hover:text-blue-600">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="rounded-lg border px-3 py-2 text-xl transition hover:border-blue-300 hover:text-blue-600 md:hidden"
          >
            {isOpen ? "✕" : "☰"}
          </button>

          <a
            href="#get-started"
            className="hidden rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-100 sm:inline-block"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="mobile-menu fixed left-0 top-[80px] z-30 w-full border-t border-slate-100 bg-white p-5 shadow-md md:hidden">
          <a href="#home" onClick={() => setIsOpen(false)} className="block py-3 text-slate-700 transition hover:text-blue-600">
            Home
          </a>
          <a href="#features" onClick={() => setIsOpen(false)} className="block py-3 text-slate-700 transition hover:text-blue-600">
            Features
          </a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block py-3 text-slate-700 transition hover:text-blue-600">
            About
          </a>
          <a href="#gallery" onClick={() => setIsOpen(false)} className="block py-3 text-slate-700 transition hover:text-blue-600">
            Gallery
          </a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block py-3 text-slate-700 transition hover:text-blue-600">
            Contact
          </a>
        </div>
      )}

      {/* Hero */}
      <section
        id="home"
        className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-24 text-center"
      >
        <div className="mx-auto max-w-4xl">
          <span className="hero-badge inline-block rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm">
            ✨ Your productivity partner
          </span>

          <h2 className="hero-title mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Organize Your Tasks.
            <span className="block text-blue-600">
              Achieve More.
            </span>
          </h2>

          <p className="hero-copy mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
            Simplify your workflow, manage your daily activities
            and achieve your goals with a smarter way to work.
          </p>

          <div className="hero-actions mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#get-started"
              className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
            >
              Get Started →
            </a>
            <a
              href="#features"
              className="rounded-lg border border-slate-200 bg-white px-8 py-3.5 font-semibold text-slate-700 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center" data-reveal="up">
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
                data-reveal={["left", "up", "right"][index]}
                style={{ transitionDelay: `${index * 120}ms` }}
                className="feature-card rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="feature-icon flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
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
          <div data-reveal="left">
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

          <div
            data-reveal="right"
            className="about-card rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl md:p-12"
          >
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
            <div className="mt-8 rounded-xl bg-white/15 p-5 transition duration-300 hover:bg-white/20">
              <p className="text-sm text-blue-100">Today's goal</p>
              <p className="mt-2 text-xl font-bold">
                Make progress every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center" data-reveal="up">
            <p className="font-semibold text-blue-600">OUR GALLERY</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Explore the TaskFlow experience
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
              Take a look at how TaskFlow helps you organize tasks,
              track progress and work better every day.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((item, index) => (
              <div
                key={item.number}
                data-reveal={["left", "up", "right", "up"][index]}
                style={{ transitionDelay: `${index * 100}ms` }}
                className="gallery-card group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className={`gallery-preview bg-gradient-to-br ${item.color} p-5`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white/80">
                      {item.label}
                    </span>
                    <span className="text-sm font-bold text-white/80">
                      {item.number}
                    </span>
                  </div>

                  <div className="mt-5 rounded-xl bg-white p-4 shadow-lg">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-red-400"></span>
                      <span className="h-2 w-2 rounded-full bg-yellow-400"></span>
                      <span className="h-2 w-2 rounded-full bg-green-400"></span>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="gallery-icon flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-xl">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <div className="h-2 w-20 rounded bg-slate-200"></div>
                        <div className="mt-2 h-2 w-12 rounded bg-slate-100"></div>
                      </div>
                    </div>
                    <div className="mt-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded border border-blue-300 bg-blue-50"></span>
                        <div className="h-2 flex-1 rounded bg-slate-200"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded border border-blue-300 bg-blue-50"></span>
                        <div className="h-2 w-3/4 rounded bg-slate-200"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded border border-slate-200"></span>
                        <div className="h-2 w-1/2 rounded bg-slate-100"></div>
                      </div>
                    </div>
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="gallery-progress h-full w-3/4 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl" data-reveal="up">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Ready to organize your work?
          </h2>
          <p className="mt-4 text-slate-500">
            Start building better habits and make your work more productive.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-100"
          >
            Let's Get Started →
          </a>
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center" data-reveal="up">
            <p className="font-semibold text-blue-600">GET IN TOUCH</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Contact Us
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
              Have a question or want to know more about TaskFlow?
              We'd love to hear from you.
            </p>
          </div>

          <div
            data-reveal="right"
            className="mt-12 grid gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-5 md:p-10"
          >
            <div className="contact-info rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-7 text-white md:col-span-2">
              <h3 className="text-2xl font-bold">Let's connect.</h3>
              <p className="mt-3 leading-7 text-blue-100">
                Get in touch with the TaskFlow team. We're happy
                to answer your questions.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="text-sm text-blue-100">Email</p>
                    <p className="mt-1 font-medium">hello@taskflow.example</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-sm text-blue-100">Phone</p>
                    <p className="mt-1 font-medium">+91 90000 12345</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-sm text-blue-100">Location</p>
                    <p className="mt-1 font-medium">
                      TaskFlow Studio
                      <br />
                      Chennai, Tamil Nadu, India
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-10 border-t border-white/20 pt-5 text-xs leading-5 text-blue-100">
                Sample contact information for demonstration purposes.
              </p>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="contact-form space-y-5 md:col-span-3"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-slate-700">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="contact-input w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="contact-input w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-slate-700">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What is this regarding?"
                  required
                  className="contact-input w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="contact-input w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                ></textarea>
              </div>

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-md shadow-blue-100 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Send Message →
              </button>

              <p className="text-xs leading-5 text-slate-400">
                Demo form: message delivery is not connected to an email
                or backend service yet.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-slate-50 px-6 py-7">
        <div
          data-reveal="up"
          className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row"
        >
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
