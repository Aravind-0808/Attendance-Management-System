import { Routes, Route, BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Loginpage from "./Pages/Loginpage";
import Adminpage from "./Pages/Adminpage";
import Superadminpage from "./Pages/Superadminpage";
import Register from "./Pages/RegisterPage";
import Userdatapage from "./Pages/Userdatapage";
import Admindatapage from "./Pages/Admindatapage";
import Userpage from "./Pages/Userpage";
import Adminuserpage from "./Pages/Adminuserpage";
import PrivateRoute from "./Components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* user route */}
        <Route path="/" element={<Loginpage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user" element={<PrivateRoute element={<Userpage/>}/>}/>
        <Route path="*" element={<h1>Not Found</h1>} />

        {/* Admin route */}
        <Route path={`/Admin`}>
          <Route path="" element={<PrivateRoute element={<Adminpage />} />} />
          <Route
            path="userdata"
            element={<PrivateRoute element={<Adminuserpage />} />}
          />
        </Route>

        {/* Superadmin route */}
        <Route path={`/Superadmin`}>
          <Route
            path=""
            element={<PrivateRoute element={<Superadminpage />} />}
          />
          <Route
            path="userdata"
            element={<PrivateRoute element={<Userdatapage />} />}
          />
          <Route
            path="admindata"
            element={<PrivateRoute element={<Admindatapage />} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
