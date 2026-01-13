import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PetDetails from './pages/PetDetails';
import UserDashboard from './pages/UserDashboard';
import ShelterDashboard from './pages/ShelterDashboard';
import AddEditPet from './pages/AddEditPet';
import './styles/App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/pets/:id" element={<PetDetails />} />
              
              <Route path="/user/dashboard" element={
                <PrivateRoute>
                  <UserDashboard />
                </PrivateRoute>
              } />
              
              <Route path="/shelter/dashboard" element={
                <PrivateRoute shelterOnly>
                  <ShelterDashboard />
                </PrivateRoute>
              } />
              
              <Route path="/shelter/add-pet" element={
                <PrivateRoute shelterOnly>
                  <AddEditPet />
                </PrivateRoute>
              } />
              
              
              <Route path="/shelter/edit-pet/:id" element={
                <PrivateRoute shelterOnly>
                  <AddEditPet />
                </PrivateRoute>
              } />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
