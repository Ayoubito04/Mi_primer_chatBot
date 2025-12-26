import './App.css'
import Header from './components/Header/Header';
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import FAQ from './components/FAQ/FAQ';
import Form from './components/Form/Form';


function App() {


  return (
    <Router>
     <Header/> 
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/form" element={<Form />} />
      </Routes>
     <Footer/>
    </Router>
  )
}

export default App
