import { Link } from "react-router";
import MyContainer from "../components/lab05/MyContainer";
import ProfileCard from "../components/lab05/ProfileCard";

export default function Lab05() {
  return (
    <>
      <h2 className="text-center my-3">Lab 05 – Context & Forms</h2>

      <div className="text-center mb-3">
        <Link to="/lab05/add" className="btn btn-primary btn-sm">Add person</Link>
      </div>

      <MyContainer element={ProfileCard} />
    </>
  );
}
