import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";
import type { User } from "./User";
import { userColumns, sampleUsers } from "./User";

function App() {
  return (
    <Router>
      <nav className="flex gap-4 p-4 border-b">
        <Link to="/input" className="text-blue-600 hover:underline">InputField</Link>
        <Link to="/table" className="text-blue-600 hover:underline">DataTable</Link>
      </nav>

      <div className="p-6">
        <Routes>
         
          <Route
            path="/input"
            element={
              <InputField
                label="Email"
                placeholder="Enter your email"
                helperText="Direct component via route"
                clearable
              />
            }
          />

        
          <Route
            path="/table"
            element={<DataTable<User> data={sampleUsers} columns={userColumns} selectable />}
          />

          <Route path="/" element={<p>Choose a component above </p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
