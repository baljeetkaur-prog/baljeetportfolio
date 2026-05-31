import Header from "./components/Header";
import Footer from "./components/Footer";
import Siteroutes from "./components/Siteroutes";
import "./App.css"; 

function App() {
  return (
    <div className="app-wrapper">
      <Header />

      {/* Page Content */}
      <main className="page-container">
        <Siteroutes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
