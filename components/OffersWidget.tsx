import React from "react";

type Offer = {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
};

const defaultOffers: Offer[] = [
  {
    id: "1",
    title: "Spend $100 to get a free gift",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer1/96/96",
  },
  {
    id: "2",
    title: "Buy 2 products get 20% discount",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer2/96/96",
  },
  {
    id: "3",
    title: "Christmas Special Sale",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer3/96/96",
  },
  {
    id: "4",
    title: "Free sample",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer4/96/96",
  },
  {
    id: "5",
    title: "Buy 2 products get 20% discount again",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer5/96/96",
  },
  {
    id: "6",
    title: "End of Season Clearance Sale",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer6/96/96",
  },
];

export type OffersWidgetProps = {
  title?: string;
  subtitle?: string;
  offers?: Offer[];
  className?: string;
};

const OffersWidget: React.FC<OffersWidgetProps> = ({
  title = "TODAY OFFERS",
  subtitle = "Claim these exclusive offers today",
  offers = defaultOffers,
  className = "",
}) => {
  return (
    <aside
      className={`w-full max-w-sm rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 ${className}`}
      aria-label="Today offers"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 px-5 pt-5">
        <div>
          <h2 className="text-sm font-bold tracking-widest text-gray-900">
            {title}
          </h2>
          <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
        </div>
        <button
          type="button"
          aria-label="Close"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 0 1 1.414 0L10 8.586l4.293-4.293a1 1 0 1 1 1.414 1.414L11.414 10l4.293 4.293a1 1 0 0 1-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 0 1-1.414-1.414L8.586 10 4.293 5.707a1 1 0 0 1 0-1.414Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* List */}
      <div className="mt-4 max-h-[520px] space-y-3 overflow-auto px-5 pb-5 pr-3">
        {offers.map((offer) => (
          <article
            key={offer.id}
            className="relative flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
          >
            <img
              src={offer.imageUrl}
              alt="Offer"
              className="h-16 w-16 flex-none rounded-lg object-cover"
              loading="lazy"
            />

            <div className="w-px self-stretch border-l border-dashed border-gray-200" />

            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-2">
                <h3 className="truncate text-[15px] font-semibold leading-6 text-gray-900">
                  {offer.title}
                </h3>
                <span className="ml-auto inline-flex flex-none items-center text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H18a2 2 0 0 1 2 2v4.5M21 3 9.75 14.25M21 3h-6m6 0v6"
                    />
                  </svg>
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">{offer.subtitle}</p>
              <div className="mt-2">
                <button
                  type="button"
                  className="inline-flex items-center rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                >
                  Get offer
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </aside>
  );
};

export default OffersWidget;
