import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/about");
  };
  return (
    <div>
      <h3>Home</h3>
      <button onClick={handleNavigate}>About</button>
    </div>
  );
}

export default Home;
