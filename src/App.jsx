import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { MdPersonOutline } from "react-icons/md";
import { TbTriangleInvertedFilled } from "react-icons/tb";
import { TbTriangleFilled } from "react-icons/tb";
import { SpeechConverterComponent } from "./components/SpeechConverterComponent";
import { ArchiveComponent } from "./components/ArchiveComponent";
import SpeechConverter from "./pages/SpeechConverter";
import Archive from "./pages/Archive"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SpeechConverter />}>
          <Route index element={<SpeechConverterComponent />} />
          <Route path="archive" element={<Archive />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
