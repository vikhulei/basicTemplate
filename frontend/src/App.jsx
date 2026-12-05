import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Global Styles
import GlobalStyles from "./design/GlobalStyles";
import Home from "./pages/home/Home";


function App() {
  return (
    <>
      <GlobalStyles />
      <Router>
        <Routes >
          Header
          {/* <Header /> */}
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
