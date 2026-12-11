import Aurora from "../../components/Aurora/Aurora";
import NavBar from "../../components/navbar/NavBar";
import BottomNavBar from "../../components/bottomnavbar/BottomNavBar";
import Hero from "./sections/hero/Hero";
import Carousel from "./sections/carousel/Carousel";
import Services from "./sections/services/Services"
import "./Home.css";

const Home = () => {
  return (
    <main className="home relative isolate flex min-h-screen w-full flex-col items-center pb-24 md:pt-28 md:pb-0">
      <div className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
        <Aurora
          colorStops={["#d49ba7", "#d49ba7", "#d49ba7"]}
          amplitude={0.55}
          blend={2}
          height={0.6}
          speed={0}
          glow={3}
          scale={0.75}
          brightness={1.5}
          intro={false}
          paused={true}
          mouseInteraction={false}
        />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center">
        <Hero />
        <Carousel />
        <Services />
      </div>
    </main>
  );
};

export default Home;
