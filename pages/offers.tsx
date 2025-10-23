import React from "react";
import type { NextPage } from "next";
import { OffersWidget } from "../components";

const OffersPage: NextPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-xl">
        <OffersWidget />
      </div>
    </div>
  );
};

export default OffersPage;
