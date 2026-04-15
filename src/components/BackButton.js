import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate("/")} style={styles.btn}>
      ⬅ Back
    </button>
  );
}

const styles = {
  btn: {
    position: "absolute",
    top: "20px",
    left: "20px",
    padding: "10px 16px",
    borderRadius: "10px",
    border: "none",
    background: "black",
    color: "white",
    cursor: "pointer",
    zIndex: 1000
  }
};

export default BackButton;