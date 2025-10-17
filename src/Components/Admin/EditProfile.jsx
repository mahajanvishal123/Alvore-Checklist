// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { updateUser } from "../../Redux/Slice/UserSlice";

// const EditProfileForm = ({ userData, onClose }) => {
//   const dispatch = useDispatch();
//   const [formData, setFormData] = useState({
//     firstname: userData?.firstname || "",
//     lastname: userData?.lastname || "",
//     phone: userData?.phone || "",
//     username: userData?.username || "",
//     profileimage: userData?.profileimage || "",
//   });

//   const handleChange = (e) => {
//     setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(updateUser({ id: userData._id, data: formData }));
//     onClose();
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div className="mb-2">
//         <label>User Name</label>
//         <input type="text" name="username" value={formData.username} onChange={handleChange} className="form-control" />
//       </div>
//       <div className="mb-2">
//         <label>First Name</label>
//         <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} className="form-control" />
//       </div>
//       <div className="mb-2">
//         <label>Last Name</label>
//         <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} className="form-control" />
//       </div>
//       <div className="mb-2">
//         <label>Phone</label>
//         <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="form-control" />
//       </div>
//       <div className="mb-2">
//         <label>Profile</label>
//         <input type="file" name="profile" value={formData.profileimage} onChange={handleChange} className="form-control" />
//       </div>
//       <div className="text-end">
//         <button type="submit" className="btn btn-success me-2">Save</button>
//         <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
//       </div>
//     </form>
//   );
// };

// export default EditProfileForm;


import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateUser } from "../../Redux/Slice/UserSlice";

const EditProfileForm = ({ userData, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    firstname: userData?.firstname || "",
    lastname: userData?.lastname || "",
    phone: userData?.phone || "",
    username: userData?.username || "",
    password: "",
    profileimage: userData?.profileimage || "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ password toggle state

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const regex = /^[0-9]*$/;
      if (!regex.test(value)) {
        setError("Phone number must contain only digits");
        return;
      } else {
        setError("");
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (error) return;

    const dataToSend = { ...formData };
    if (!formData.password) delete dataToSend.password;

    dispatch(updateUser({ id: userData._id, data: dataToSend }));
    onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label>User Name</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="mb-2">
        <label>First Name</label>
        <input
          type="text"
          name="firstname"
          value={formData.firstname}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="mb-2">
        <label>Last Name</label>
        <input
          type="text"
          name="lastname"
          value={formData.lastname}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="mb-2">
        <label>Phone</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`form-control ${error ? "is-invalid" : ""}`}
          maxLength="15"
        />
        {error && <div className="invalid-feedback">{error}</div>}
      </div>

      {/* Password field with toggle */}
      <div className="mb-2 position-relative">
        <label>Change Password (optional)</label>
        <input
          type={showPassword ? "text" : "password"} // toggle type
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="form-control"
          placeholder="Enter new password if you want to change"
        />
        <span
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: "10px",
            top: "38px",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </span>
      </div>

      <div className="mb-2">
        <label>Profile</label>
        <input
          type="file"
          name="profile"
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <div className="text-end">
        <button type="submit" className="btn btn-success me-2">
          Save
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditProfileForm;


