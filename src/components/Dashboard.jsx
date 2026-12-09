
import { useEffect, useState } from "react";

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [message, setMessage] = useState("Loading...");
  const [editName, setEditName] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      window.location.replace("/");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/user/get-profile/",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setUserData(data.userData);
      setEditName(data.userData.regName);
      setMessage("Profile loaded successfully");

    } catch (error) {
      console.error(error);
      localStorage.removeItem("userToken");
      window.location.replace("/");
    }
  };

  const updateAccount = async () => {
    if (!editName.trim()) {
      alert("Name cannot be empty");
      return;
    }

    const token = localStorage.getItem("userToken");

    try {
      const response = await fetch(
        `http://localhost:5000/user/update-user/${userData._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            regName: editName
          })
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setUserData(data.updatedData);
        setEditName(data.updatedData.regName);
        setEditMode(false);
        alert("Account updated successfully");
      } else {
        alert(data.message || "Unable to update account");
      }

    } catch (error) {
      console.error("Update error:", error);
      alert("Server error while updating account");
    }
  };

  const deleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) {
      return;
    }

    const token = localStorage.getItem("userToken");

    try {
      const response = await fetch(
        `http://localhost:5000/user/delete-user/${userData._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Account deleted successfully");
        localStorage.removeItem("userToken");
        window.location.replace("/");
      } else {
        alert(data.message || "Unable to delete account");
      }

    } catch (error) {
      console.error(error);
      alert("Server error while deleting account");
    }
  };

  return (
    <div>
      <h1>Welcome to Dashboard</h1>
      <p>{message}</p>

      {userData && (
        <div>
          <h3>Name: {userData.regName}</h3>
          <h3>Email: {userData.regEmail}</h3>

          {editMode ? (
            <div>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Enter new name"
              />

              <button onClick={updateAccount}>
                Save Changes
              </button>

              <button onClick={() => {
                setEditMode(false);
                setEditName(userData.regName);
              }}>
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={() => setEditMode(true)}>
              Edit Account
            </button>
          )}

          <button onClick={deleteAccount}>
            Delete Account
          </button>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
