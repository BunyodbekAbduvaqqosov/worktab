import "./App.css";
import Comments from "./components/Comments";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Izohlar from "./components/Izohlar";
import Kontrakt from "./components/Kontrakt";
import Navbar from "./components/Navbar";
import Price from "./components/Price";
 
 
function App() {
  return (
    <>
    <Navbar />
    <Header />
    <Comments />
    <Izohlar/>
    <Price/>
    <Kontrakt/>
    <Footer/>
    </>
  );
}

export default App;
