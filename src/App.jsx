import { Link } from "react-router";
import Home from "./pages/Home";
import Nav from "./components/Nav";

function App() {
  return (
    <>
      <div className="bg-blue-900 min-h-dvh">
        <header>
          <Nav />
        </header>
        <main className=" w-full mx-auto p-6 max-w-[1110px]">
          <Home />
        </main>
      </div>
    </>
  );
}

export default App;
