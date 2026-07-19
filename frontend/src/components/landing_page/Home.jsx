import Header from "../header/Header";

function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      <section
        id="home"
        className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 pt-24"
      >
        <div className="text-center">

          <p className="mb-5 text-cyan-400">
            👋 Hello, I'm
          </p>

          <h1 className="mb-6 text-6xl font-extrabold text-white lg:text-7xl">
            Mohit Singh represents Mohit Sir Official 
          </h1>

          <h2 className="mb-8 text-2xl font-medium text-gray-400">
            Full Stack Developer • UI Designer • Freelancer
          </h2>

          <div className="flex justify-center gap-5">
            <button className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-black hover:bg-cyan-400">
              View Projects
            </button>

            <button className="rounded-xl border border-gray-700 px-8 py-4 font-semibold text-white hover:border-cyan-400">
              Contact Me
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Home;