import '@/App.css'
import Layout from '@/layout/Layout.jsx'
import { Routes, Route } from 'react-router-dom';
import Home from '@/pages/home/Home.jsx';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="*" element={<div>Not Found bitch !!!</div>} />
    </Routes>
  );
}
