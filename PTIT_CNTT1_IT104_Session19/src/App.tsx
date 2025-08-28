import ShoppingCart from "./components/ShoppingCart";
import Main from "./components/Ex02/main";
import RenderCounter from "./components/RenderCounter";
import RandomQuote from "./components/Randomquote";
import RegistrationForm from "./components/Ex04";
import KeyTracker from "./components/KeyTracker";
import ScrollToSection from "./components/ScrollToSection";
import LoginForm from "./components/Ex08";

function App() {
  return (
    <>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <ShoppingCart />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <Main />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <RenderCounter />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <RegistrationForm />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <RandomQuote />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <KeyTracker />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <ScrollToSection />
      </div>
      <div style={{ border: "2px solid red", padding: "10px", marginBottom: "10px" }}>
        <LoginForm />
      </div>
    </>
  );
}

export default App;