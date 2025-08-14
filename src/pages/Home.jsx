import { ReactLenis } from '../components/ReactLenis'
import FloatingNav from '../components/FloatingNav'
import Loader from '../components/Loader'
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion"
import { SiSpacex } from "react-icons/si"
import { FiMapPin } from "react-icons/fi"
import { useRef } from "react"
import Card from '../components/Card'

/**
 * MAIN COMPONENT
 */
export const SmoothScrollHero = () => {
  return (
    <div className="bg-zinc-950">
      <ReactLenis root options={{ lerp: 0.05 }}>
        <FloatingNav />
        <Hero />
        <FeaturesSection />
        <Loader />
        {/* <Schedule /> */}
      </ReactLenis>
    </div>
  );
};

/**
 * HERO SECTION
 */
const SECTION_HEIGHT = 1500;

const Hero = () => {
  return (
    <div
      style={{ height: `calc(${SECTION_HEIGHT}px + 100vh)` }}
      className="relative w-full"
    >
      <CenterImage />
      <ParallaxImages />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-zinc-950/0 to-zinc-950" />
    </div>
  );
};



const CenterImage = () => {
  const { scrollY } = useScroll();

  const clip1 = useTransform(scrollY, [0, 1500], [25, 0]);
  const clip2 = useTransform(scrollY, [0, 1500], [75, 100]);

  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;

  const backgroundSize = useTransform(
    scrollY,
    [0, SECTION_HEIGHT + 500],
    ["170%", "100%"]
  );
  const opacity = useTransform(
    scrollY,
    [SECTION_HEIGHT, SECTION_HEIGHT + 500],
    [1, 0]
  );

  return (
    <Motion.div
      className="sticky top-0 h-screen w-full"
      style={{
        clipPath,
        backgroundSize,
        opacity,
        backgroundImage:
          "url(https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

/**
 * PARALLAX IMAGE LIST
 */
const ParallaxImages = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-[200px]">
      <ParallaxImg
        src="https://plus.unsplash.com/premium_photo-1675333925833-504b1bbaa4c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJpdGNvaW58ZW58MHx8MHx8fDA%3D"
        alt="Launch 1"
        start={-200}
        end={200}
        className="w-1/3"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Launch 2"
        start={200}
        end={-250}
        className="mx-auto w-2/3"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1625314887424-9f190599bd56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cm9ib3R8ZW58MHx8MHx8fDA%3D"
        alt="Satellite 1"
        start={-200}
        end={200}
        className="ml-auto w-1/3"
      />
      <ParallaxImg
        src="https://plus.unsplash.com/premium_photo-1679756098899-8bb057b6acf6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhY2slMjBkYXRhfGVufDB8fDB8fHww"
        alt="Satellite 2"
        start={0}
        end={-500}
        className="ml-24 w-5/12"
      />
    </div>
  );
};

const ParallaxImg = ({ className, alt, src, start, end }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);

  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`;

  return (
    <Motion.img
      src={src}
      alt={alt}
      className={className}
      ref={ref}
      style={{ transform, opacity }}
    />
  );
};

/**
 * FEATURES SECTION
 */
const FeaturesSection = () => {
  const features = [
    { title: "AI-Powered Agents", icon: "🤖", desc: "Self-operating agents capable of making intelligent decisions." },
    { title: "Blockchain Security", icon: "🔗", desc: "Immutable, trustless record-keeping for all agent actions." },
    { title: "Arweave Storage", icon: "📦", desc: "Permanent, decentralized storage of agent data." },
    { title: "Agent-to-Agent Communication", icon: "💬", desc: "Secure peer-to-peer information exchange between agents." },
    { title: "Task Automation", icon: "⚙️", desc: "Automates repetitive workflows to save time and reduce errors." },
    { title: "Scalable Architecture", icon: "📈", desc: "Easily scale the system to handle growing workloads." },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((f, i) => (
        <TiltCard key={i} title={f.title} icon={f.icon} desc={f.desc} />
      ))}
    </section>
  );
};

const TiltCard = ({ title, icon, desc }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x);
  const ySpring = useSpring(y);
  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) * 32.5;
    const mouseY = (e.clientY - rect.top) * 32.5;
    const rX = (mouseY / rect.height - 16.25) * -1;
    const rY = mouseX / rect.width - 16.25;
    x.set(rX);
    y.set(rY);
  };

  return (
    <Motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ transformStyle: "preserve-3d", transform }}
      className="relative h-60 w-full rounded-xl bg-to-br from-white to-violet-300 cursor-pointer"
      // className="relative h-60 w-full rounded-xl bg-white/10 backdrop-blur-md transition-all duration-300 hover:backdrop-blur-xl hover:bg-white/20"
    >
      <div
        style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
        className="absolute inset-4 p-6 rounded-xl bg-black shadow-lg flex flex-col items-center justify-center text-center"
      >
        <div style={{ transform: "translateZ(50px)" }} className="text-4xl mb-4">{icon}</div>
        <h3 style={{ transform: "translateZ(40px)" }} className="text-lg font-bold">{title}</h3>
        <p style={{ transform: "translateZ(30px)" }} className="text-sm text-slate-600">{desc}</p>
      </div>
    </Motion.div>
  );
};
