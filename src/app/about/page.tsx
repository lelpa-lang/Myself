export default function AboutPage() {
  return (
    <section className="w-full py-20 px-6">
      <div
        className="max-w-5xl mx-auto rounded-3xl p-10 text-center shadow-xl"
        style={{
          background: "linear-gradient(to right,  #008000, #66cc66)",
        }}
      >
        <h1 className="text-4xl font-bold text-black mb-4">About Me</h1>
        <p className="text-black text-lg">
          Hi!"I am a motivated student currently developing my skills in technology and data Analytics. I enjoy learning new tools, solving problems through code, and building simple projects that help me improve my technical foundation. I’m constantly exploring opportunities to grow—whether through hands-on projects, collaborative work, or applying classroom knowledge to real-world tasks."
        </p>
      </div>
    </section>
  );
}