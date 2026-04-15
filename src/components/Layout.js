import BackButton from "./BackButton";

function Layout({ children }) {
  return (
    <div style={styles.container}>
      <BackButton />
      {children}
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    width: "100vw",
    height: "100vh"
  }
};

export default Layout;