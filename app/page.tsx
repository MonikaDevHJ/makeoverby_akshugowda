import LandingPage from "./component/LandingPage";
import Navbar from "./component/Navbar" 
import Services from "./component/Services";
import Reviews from "./component/Reviews";
import OurWork from "./component/OurWork";

export default function Home() {
  return (
    <div className="">
      <Navbar/>
      <LandingPage/>
      <Services/>
      <Reviews/>
      <OurWork/>
      Akshaya MakeOvers
    </div>
  );
}
