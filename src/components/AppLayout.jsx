import NavBar from "./NavBar";
import Footer from "./Footer";

function AppLayout({ children }) {
  return (
    <>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default AppLayout;
