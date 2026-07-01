import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AdminReg } from "./mycomponents/admin/AdminReg";
import { AdminHome } from "./mycomponents/admin/Adminhome";
import { ShowAdmin } from "./mycomponents/admin/ShowAdmin";
import { MedicalReg } from "./mycomponents/admin/MedicalReg.jsx";
import { ShowMedical } from "./mycomponents/admin/ShowMedical.jsx";
import { EditMedical } from "./mycomponents/admin/EditMedical.jsx";
import { DeleteMedical } from "./mycomponents/admin/DeleteMedical.jsx";
import Home from "./mycomponents/home/HomePage.jsx";
import { Search } from "./mycomponents/home/Search.jsx";
import { Login } from "./mycomponents/home/Login.jsx";
import { AuthError } from "./mycomponents/home/AuthError.jsx";
import { MedicalHome } from "./mycomponents/medical/MedicalHome";
import { MedicineReg } from "./mycomponents/medical/MedicineReg.jsx";
import { ShowMedicine } from "./mycomponents/medical/ShowMedicine.jsx";
import Logout from "./mycomponents/home/Logout.jsx";
import { EditMedicine } from "./mycomponents/medical/EditMedicine.jsx";
import { DeleteMedicine } from "./mycomponents/medical/DeleteMedicine.jsx";
import { UpdatePass } from "./mycomponents/admin/UpdatePass.jsx";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/autherror" element={<AuthError />} />
          <Route path="/update_pass" element={<UpdatePass />} />

          <Route path="/adminhome" element={<AdminHome />} />
          <Route path="/adminregistration" element={<AdminReg />} />
          <Route path="/show_all_admin" element={<ShowAdmin />} />
          <Route path="/medicalregistration" element={<MedicalReg />} />
          <Route path="/show_all_medicals" element={<ShowMedical />} />
          <Route path="/edit_medical/:id" element={<EditMedical />} />
          <Route path="/delete_medical/:id" element={<DeleteMedical />} />
          <Route path="/searchMed" element={<Search />} />

          <Route path="/medicalhome" element={<MedicalHome />} />
          <Route path="/medicinereg" element={<MedicineReg />} />
          <Route path="/show_all_medicines" element={<ShowMedicine />} />
          <Route path="/edit_medicine/:id" element={<EditMedicine />} />
          <Route path="/delete_medicine/:id" element={<DeleteMedicine />} />
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
