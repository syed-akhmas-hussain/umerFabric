import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
const AppLayout = () => {
  return (
    <div className="min-h-dvh">
      <Header />
      <main className="my-10">
        <Outlet />
      </main>
      <Footer/>
    </div>
  );
};
export default AppLayout;
