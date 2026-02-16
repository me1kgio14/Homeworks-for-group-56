import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home</h1>
      <button onClick={() => navigate("/profile")}>Profile</button>
      <button onClick={() => navigate("/about")}>About</button>
    </div>
  );
};

export default Home;