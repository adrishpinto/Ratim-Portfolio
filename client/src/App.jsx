import { motion, useReducedMotion } from "framer-motion";
import image1 from "./assets/2.jpeg";
import image2 from "./assets/1.jpeg";
import image3 from "./assets/3.jpeg";
/* ---------- Fill these in before publishing ---------- */
const EMAIL = "[Add email address]";
const PHONE = "[Add contact number]";
/* ----------------------------------------------------- */

const nav = [
  ["About", "#about"],
  ["Philosophy", "#philosophy"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

const skills = [
  "Communication and interpersonal skills",
  "Classroom management",
  "Lesson planning and preparation",
  "Student engagement",
  "Teamwork and collaboration",
  "Creative teaching methods",
  "Time management",
  "Patience and adaptability",
];

const experience = [
  {
    title: "Multicultural Programme",
    meta: "My first real classroom experience",
    body: [
      "The Multicultural Programme was my first real experience of what it feels like to be a teacher. I started by observing other teachers, learning how they managed their classrooms and interacted with students.",
      "When it was my turn to engage with the students, I was honestly quite nervous. But as I started interacting with the class and taking part in activities, I gradually became more comfortable and confident.",
      "This experience taught me that teaching is not just about explaining lessons, but also about connecting with students and making them feel comfortable enough to learn. It was the first time I truly realised how much I would enjoy being a teacher.",
    ],
  },
  {
    title: "Teaching Internship",
    meta: "3 months · English & Social Science · Classes 6 to 9",
    body: [
      "As part of my B.A.B.Ed programme, I completed a three-month teaching internship, where I taught English and Social Science to students from Classes 6 to 9.",
      "This gave me the opportunity to put what I had learned into practice and gain hands-on classroom experience. Over time, I became more confident in teaching and communicating with students.",
      "One of the most rewarding parts was seeing students become more engaged and participate actively in my classes. The experience taught me patience, adaptability, and the importance of understanding different learning styles. Most importantly, it strengthened my desire to become a teacher.",
    ],
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, title, children, narrow = true }) {
  return (
    <section id={id} className="scroll-mt-24 px-6 py-16 sm:py-20">
      <div className={`mx-auto ${narrow ? "max-w-2xl" : "max-w-4xl"}`}>
        <Reveal className="mb-8 text-center">
          <h2 className="font-display text-4xl font-semibold italic text-rose-950 sm:text-5xl">
            {title}
          </h2>
          <div
            className="mx-auto mt-4 flex items-center justify-center gap-3"
            aria-hidden
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-rose-200" />
            <span className="text-rose-300">❀</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-rose-200" />
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

const Prose = ({ children }) => (
  <p className="text-[1.05rem] leading-8 text-stone-600">{children}</p>
);

/* Framed photo: soft tinted backdrop offset behind a white-bordered image */
function Photo({ src, alt, className = "", shape = "rounded-3xl", tilt = 0 }) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden
        className={`absolute inset-0 translate-x-3 translate-y-3 bg-gradient-to-br from-rose-200/70 to-violet-200/70 ${shape}`}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ transform: `rotate(${tilt}deg)` }}
        className={`relative h-full w-full border-4 border-white object-cover shadow-xl shadow-rose-200/50 ${shape}`}
      />
    </div>
  );
}

export default function Portfolio() {
  const reduce = useReducedMotion();
  const isSet = (v) => !v.startsWith("[");

  return (
    <div className="font-body relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-violet-50 text-stone-700">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Nunito:wght@400;500;600&display=swap');
        html { scroll-behavior: smooth; }
        .font-display { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-body { font-family: 'Nunito', system-ui, sans-serif; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
      `}</style>

      {/* Soft blooms */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-rose-200/60 blur-3xl"
        animate={reduce ? {} : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-[40rem] h-[28rem] w-[28rem] rounded-full bg-violet-200/50 blur-3xl"
        animate={reduce ? {} : { x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
          <a
            href="#top"
            className="font-display text-xl font-semibold text-rose-700"
          >
            Ratim
          </a>
          <ul className="flex gap-1 overflow-x-auto text-sm font-medium text-stone-500">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="whitespace-nowrap rounded-full px-3 py-1.5 transition-colors hover:bg-rose-100 hover:text-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="relative">
        {/* Hero */}
        <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-rose-200 via-pink-200 to-violet-200 shadow-lg shadow-rose-200/60 ring-4 ring-white"
          >
            <span className="font-display text-4xl font-semibold text-rose-700">
              RS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display mt-8 text-6xl font-semibold tracking-tight text-rose-950 sm:text-7xl"
          >
            Ratim <span className="italic text-rose-500">Shithung</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="rounded-full bg-rose-100 px-4 py-1.5 text-sm font-semibold text-rose-700">
              B.A.B.Ed
            </span>
            <span className="text-sm font-medium text-stone-500">
              Kamjong, Manipur
            </span>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={reduce ? {} : { y: -2 }}
            className="mt-10 rounded-full bg-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-300/50 transition-colors hover:bg-rose-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            Get to know me
          </motion.a>
        </section>

        {/* About: arched portrait beside the text */}
        <Section id="about" title="About me" narrow={false}>
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,18rem)_1fr]">
            <Reveal>
              <Photo
                src={image3}
                alt="Ratim Shithung"
                shape="rounded-t-[999px] rounded-b-3xl"
                className="mx-auto aspect-[3/4] w-full max-w-[18rem]"
              />
            </Reveal>
            <Reveal
              delay={0.1}
              className="rounded-[2rem] border border-white/80 bg-white/70 p-8 text-center shadow-[0_20px_60px_-25px_rgba(190,24,93,0.25)] backdrop-blur-xl md:text-left"
            >
              <Prose>
                I'm Ratim Shithung, a B.A.B.Ed graduate from Kamjong, Manipur.
                I'm passionate about teaching, connecting with students, and
                creating a positive learning environment. I enjoy exploring new
                ways to make learning interesting, interactive, and meaningful
                for everyone.
              </Prose>
            </Reveal>
          </div>
        </Section>

        <Section id="philosophy" title="Teaching philosophy">
          <Reveal className="text-center">
            <Prose>
              I believe every student is unique and learns in their own way. My
              approach to teaching focuses on patience, encouragement, and
              active participation. I want to create a classroom where students
              feel comfortable asking questions, sharing ideas, and discovering
              their potential.
            </Prose>
          </Reveal>
        </Section>

        <Section id="skills" title="Skills" narrow={false}>
          <ul className="flex flex-wrap justify-center gap-3">
            {skills.map((s, i) => (
              <Reveal key={s} delay={i * 0.05}>
                <li className="list-none">
                  <motion.span
                    whileHover={reduce ? {} : { y: -3, scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className="inline-block cursor-default rounded-full border border-violet-100 bg-violet-50/80 px-5 py-2 text-sm font-medium text-violet-700"
                  >
                    {s}
                  </motion.span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="goals" title="My goals">
          <Reveal className="text-center">
            <Prose>
              My goal is to become an inspiring educator who makes a positive
              difference in students' lives. I want to encourage curiosity,
              build students' confidence, and help them develop the knowledge
              and skills they need for the future.
            </Prose>
          </Reveal>
        </Section>

        {/* Experience: wide photo banner leads into the timeline */}
        <Section id="experience" title="Teaching experience">
          <Reveal className="mb-14">
            <Photo
              src={image1}
              alt="Ratim during her teaching experience"
              className="aspect-[16/10] w-full"
              tilt={-1}
            />
          </Reveal>
          <ol className="relative space-y-10 border-l-2 border-rose-200 pl-8">
            {experience.map((e) => (
              <li key={e.title} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[2.6rem] top-6 h-4 w-4 rounded-full border-4 border-white bg-rose-400 shadow"
                />
                <Reveal className="rounded-[2rem] border border-white/80 bg-white/70 p-7 shadow-[0_20px_60px_-25px_rgba(190,24,93,0.25)] backdrop-blur-xl sm:p-9">
                  <h3 className="font-display text-3xl font-semibold text-rose-950">
                    {e.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-rose-500">
                    {e.meta}
                  </p>
                  <div className="mt-4 space-y-4">
                    {e.body.map((p) => (
                      <Prose key={p.slice(0, 24)}>{p}</Prose>
                    ))}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="journey" title="My journey as a student">
          <Reveal className="space-y-4 text-center">
            <Prose>
              My B.A.B.Ed journey has been about more than just earning a
              degree. It has helped me understand education from a different
              perspective and appreciate the role teachers play in shaping
              students' lives.
            </Prose>
            <Prose>
              I've been fortunate to learn from teachers who have inspired me
              through their knowledge, dedication, and the way they connect with
              students. I have always looked up to them as role models and often
              find myself thinking about the kind of teacher I want to become.
            </Prose>
            <Prose>
              I hope to carry the lessons I've learned from them into my own
              classroom someday and make a similar positive difference in my
              students' lives.
            </Prose>
          </Reveal>
        </Section>

        {/* Reflection: photo + text side by side */}
        <Section id="reflection" title="Reflection" narrow={false}>
          <div className="grid items-center gap-10 md:grid-cols-[1fr_minmax(0,18rem)]">
            <Reveal className="order-2 rounded-[2rem] bg-gradient-to-br from-rose-100/80 to-violet-100/80 p-8 text-center sm:p-10 md:order-1 md:text-left">
              <div className="space-y-4">
                <Prose>
                  Looking back on my journey so far, I've realised that becoming
                  a teacher is just as much about learning as it is about
                  teaching. Every experience, whether it was observing teachers,
                  interacting with students, or learning from my own professors,
                  has taught me something valuable.
                </Prose>
                <Prose>
                  I've grown more confident, learned to communicate better, and
                  developed a deeper appreciation for the role educators play in
                  shaping young minds. I know I still have a lot to learn, but
                  I'm excited about the journey ahead and the kind of teacher I
                  hope to become.
                </Prose>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="order-1 md:order-2">
              <Photo
                src={image2}
                alt="A moment from my journey"
                className="mx-auto aspect-[4/5] w-full max-w-[18rem]"
                tilt={2}
              />
            </Reveal>
          </div>
        </Section>

        <Section id="contact" title="Contact me">
          <Reveal className="text-center">
            <Prose>
              I'd love to connect with fellow educators, students, and anyone
              passionate about learning and education.
            </Prose>
            <div className="mx-auto mt-8 max-w-sm rounded-[2rem] border border-white/80 bg-white/70 p-7 text-left shadow-[0_20px_60px_-25px_rgba(190,24,93,0.25)] backdrop-blur-xl">
              <dl className="space-y-3 text-stone-600">
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-rose-700">Name</dt>
                  <dd>Ratim Shithung</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-rose-700">Location</dt>
                  <dd>Kamjong, Manipur</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-rose-700">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${isSet(EMAIL) ? EMAIL : "rshithung@gmail.com"}`}
                      className="underline decoration-rose-300 underline-offset-4 hover:text-rose-600"
                    >
                      {isSet(EMAIL) ? EMAIL : "rshithung@gmail.com"}
                    </a>
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-rose-700">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${isSet(PHONE) ? PHONE : "7085945880"}`}
                      className="underline decoration-rose-300 underline-offset-4 hover:text-rose-600"
                    >
                      {isSet(PHONE) ? PHONE : "7085945880"}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="relative px-6 pb-10 pt-4 text-center text-sm text-stone-400">
        © {new Date().getFullYear()} Ratim Shithung
      </footer>
    </div>
  );
}
