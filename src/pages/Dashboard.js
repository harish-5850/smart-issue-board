import IssueForm from "./IssueForm";
import IssueList from "./IssueList";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Dashboard() {
  const handleLogout = async () => {
    await signOut(auth);
  };

return (
  <div className="container">
    <h1>Smart Issue Board</h1>

    <IssueForm />

    <hr />

    <IssueList />

    <br />

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </div>
);

}

export default Dashboard;
