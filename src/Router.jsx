
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Table1 from "./Table1";
import Head from "./head";
import Contact from "./Contact";
import "./App.css";

function Router() {
    return (
        <BrowserRouter>
            <div className="app-shell">
                <nav className="nav-bar">
                    <Link to="/">CRUD</Link>
                    <Link to="/counter">Counter</Link>
                    <Link to="/contact">My Details</Link>
                </nav>
                <main className="page-content">
                    <Routes>
                        <Route path="/" element={<Table1 />} />
                        <Route path="/counter" element={<Head />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}
export default Router;
