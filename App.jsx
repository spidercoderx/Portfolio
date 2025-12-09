import React from "react";

export default function App() {
  const linkedin = "https://www.linkedin.com/in/your-linkedin";
  const github = "https://github.com/your-github";

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied: " + text);
    } catch {
      alert("Copy failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <header className="bg-white shadow sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="font-semibold text-lg">Suyash Jain</a>
          <nav className="hidden md:flex gap-6 text-slate-600">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#skills" className="hover:text-blue-600">Skills</a>
            <a href="#projects" className="hover:text-blue-600">Projects</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <section id="home" className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold">Hi, I'm <span className="text-blue-600">Suyash Jain</span></h1>
            <p className="mt-4 text-lg">Backend-focused Software Engineer — Java | Spring Boot | MySQL</p>
            <p className="mt-2 text-sm text-slate-600">Bhopal, Madhya Pradesh · <a href="tel:+919479796969" className="text-slate-800">+91-9479796969</a></p>
            <div className="mt-6 flex gap-3">
              <a href="#projects" className="px-4 py-2 bg-blue-600 text-white rounded-md">View Projects</a>
              <a href="#" onClick={(e)=>e.preventDefault()} className="px-4 py-2 border rounded-md">Download CV</a>
            </div>
          </div>

          <aside className="bg-white rounded-xl p-4 shadow">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600">LinkedIn</a></li>
              <li><a href={github} target="_blank" rel="noopener noreferrer" className="text-slate-800">GitHub</a></li>
              <li><button onClick={()=>copyToClipboard("+919479796969")} className="text-left w-full">Copy Phone</button></li>
              <li><button onClick={()=>copyToClipboard("suyashjain2202@gmail.com")} className="text-left w-full">Copy Email</button></li>
            </ul>
          </aside>
        </section>

        <section id="about" className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-semibold">About</h2>
            <p className="mt-4 text-slate-700">I am <strong>Suyash Jain</strong>, a motivated Computer Science graduate with strong Java and backend skills...</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold">Education</h3>
            <p className="mt-3 text-sm">B.Tech — Computer Science Engineering<br/>Technocrats Institute of Technology & Science, Bhopal<br/>CGPA: 7.80 (2021–2025)</p>
          </div>
        </section>

        <section id="skills" className="mt-12">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <h4 className="font-medium">Languages & Frameworks</h4>
              <p className="text-sm mt-2">Java, Spring Boot, Python, MERN</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <h4 className="font-medium">Databases</h4>
              <p className="text-sm mt-2">MySQL, JDBC</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <h4 className="font-medium">Tools</h4>
              <p className="text-sm mt-2">NetBeans, Eclipse, VS Code, Git</p>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <h3 className="font-medium">MediTrack</h3>
              <p className="text-sm text-slate-600">Java · Servlets · JDBC · MySQL · MVC</p>
              <p className="mt-2 text-slate-700">MediTrack is a web-based medical management system with billing and inventory...</p>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-12">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <div className="mt-4 md:flex gap-4">
            <div className="bg-white p-6 rounded-xl shadow md:w-1/3">
              <p>Email: <a href="mailto:suyashjain2202@gmail.com">suyashjain2202@gmail.com</a></p>
              <p className="mt-2">Phone: <a href="tel:+919479796969">+91-9479796969</a></p>
            </div>
            <form className="bg-white p-6 rounded-xl shadow flex-1">
              <label className="block"><span className="text-sm">Name</span><input className="mt-1 w-full border rounded-md p-2" /></label>
              <label className="block mt-3"><span className="text-sm">Email</span><input className="mt-1 w-full border rounded-md p-2" /></label>
              <label className="block mt-3"><span className="text-sm">Message</span><textarea className="mt-1 w-full border rounded-md p-2" rows="4" /></label>
              <div className="mt-4"><button className="px-4 py-2 bg-blue-600 text-white rounded-md">Send</button></div>
            </form>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-6 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-sm text-slate-600">© {new Date().getFullYear()} Suyash Jain</div>
      </footer>
    </div>
  );
}
