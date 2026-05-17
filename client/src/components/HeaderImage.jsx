import { Suspense } from "react";
import img1 from "../assets/2.jpg";

function HeaderImage() {
  return (
    <div className="card card-body p-0">
      <div style={{ boxSizing:'border-box' }}>
        <img src={img1} width="100%" className="shadow" alt="" />
      </div>

      <p className="display-5 card-img-overlay header-text-quote h-100 d-flex flex-row justify-content-start">
        Research is formalized curiosity
      </p>
    </div>
  );
}

export default HeaderImage;
