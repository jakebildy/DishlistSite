import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShopperProblem from "./components/Personalization";
import MealPlanAnatomy from "./components/ProblemSolution";
import HowItWorks from "./components/HowItWorks";
import WhyItWorks from "./components/ImpactSection";
import WhereItLives from "./components/Integrations";
import FAQ from "./components/FAQ";
import BookMeeting from "./components/DemoCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ShopperProblem />
      <MealPlanAnatomy />
      <HowItWorks />
      <WhyItWorks />
      <WhereItLives />
      <FAQ />
      <BookMeeting />
      <Footer />
    </main>
  );
}
