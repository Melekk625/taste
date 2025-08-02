import { useState } from 'react';
import { Route, Routes } from "react-router";
import './App.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route index element={<Home />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>

    </>
  )
}

export default App
