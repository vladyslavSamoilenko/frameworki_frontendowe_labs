import { Link } from "react-router";
import MyContainer from "../components/lab04/MyContainer";
import ProfileCard from "../components/lab04/ProfileCard";

export default function Lab04() {
  return (
    <>
      <h2 className="text-center my-3">Lab 04 – Context & Forms</h2>

      <div className="text-center mb-3">
        <Link to="/lab04/add" className="btn btn-primary btn-sm">Add person</Link>
      </div>

      <MyContainer element={ProfileCard} />
    </>
  );
}
