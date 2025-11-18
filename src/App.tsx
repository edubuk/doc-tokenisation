import { Routes, Route} from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import ThreeDotLoader from "./components/Loader/ThreeDotLoader";

// Lazy-loaded pages
//const Home = lazy(() => import("./pages/Home"));
import AOS from "aos";
import "aos/dist/aos.css";
const AdminUsersPage = lazy(()=>import("./pages/Admin"));
const Layout = lazy(()=>import("./Layout/Layout"));

function App() {

useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: false,     // whether animation should happen only once
    });
  }, []);



  return (
    <div>
          <Suspense fallback={<div className="flex justify-center items-center text-3xl text-[#03257e] font-bold h-[80vh]" data-aos="zoom-in">Loading {""} <ThreeDotLoader w={2} h={2} yPos={'end'} /></div>}>
            <Routes>
              <Route path="/" element={<Layout><AdminUsersPage/></Layout>} />
            </Routes>
          </Suspense>
    </div>
  );
}

export default App;
