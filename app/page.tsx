import LandingPage from "./component/LandingPage";
import Services from "./component/Services";
import Reviews from "./component/Reviews";
import OurWork from "./component/OurWork";
import ContactUs from "./component/ContactUs";
export default function Home() {
  return (
    <div className="">
      <LandingPage/>
      <Services/>
      <Reviews/>
      <OurWork/>
      <ContactUs/>
    </div>
  );
}
