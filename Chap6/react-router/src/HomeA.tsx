// The book imports from "react-router-dom" here; since React Router v7
// everything lives in the "react-router" package we installed.
import { Link, Outlet, useNavigate } from "react-router";

export function HomeA() {
  const navigate = useNavigate();

  const onClick = () => {
    navigate("/a/c");
  };

  return (
    <div>
      <button onClick={onClick}>back</button>
      <Link to="/b" state={{ message: "Hello World" }}>
        HomeA
      </Link>
      <Outlet />
    </div>
  );
}
