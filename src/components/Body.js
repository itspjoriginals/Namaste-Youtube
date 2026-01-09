import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Head from "./Head";

const Body = () => {
  return (
    <>
      <Head />
      <div className="grid grid-cols-12">
        <Sidebar />
        <div className="col-span-11">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Body;
