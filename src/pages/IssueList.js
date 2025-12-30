import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  where,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

function IssueList() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "issues"),
      where("userId", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const issuesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setIssues(issuesData);
    });

    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, newStatus) => {
    await updateDoc(doc(db, "issues", id), {
      status: newStatus,
    });
  };

  const deleteIssue = async (id) => {
    await deleteDoc(doc(db, "issues", id));
  };

  return (
    <div>
      <h2>Your Issues</h2>

      {issues.length === 0 && <p>No issues found</p>}

      {issues.map((issue) => (
<div key={issue.id} className="issue-card">

          <h4>{issue.title}</h4>
          <p>{issue.description}</p>

          <label>Status: </label>
          <select
            value={issue.status}
            onChange={(e) => updateStatus(issue.id, e.target.value)}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <br /><br />

<button
  style={{
    backgroundColor: "#d32f2f",
    marginTop: "10px"
  }}
  onClick={() => deleteIssue(issue.id)}
>
  Delete
</button>

        </div>
      ))}
    </div>
  );
}

export default IssueList;
