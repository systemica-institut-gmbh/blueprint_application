import Footer from "components/footer/footer";
import Header from "components/header/header";

const Layout: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <>
      <Header />
      <div className="flex pt-20 pb-10 sm:pt-40 md:pt-40 lg:pt-40">
        <div className="main-content">{children}</div>
      </div>
      <Footer />
    </>
  );
};

export default Layout;
