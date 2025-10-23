import React from "react";
import { OffersWidget } from "../components";

export default function OffersDemoPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto flex max-w-5xl items-start gap-8">
          <div className="hidden flex-1 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 lg:block">
            <p className="text-sm text-gray-600">
              This is just a placeholder area to simulate a page background.
            </p>
          </div>
          <div className="w-full lg:w-auto">
            <OffersWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
