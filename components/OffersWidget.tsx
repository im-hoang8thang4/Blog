import React from "react";

export type OfferItem = {
  id: string | number;
  title: string;
  subtitle?: string;
  imageUrl: string;
  href?: string;
};

export type OffersWidgetProps = {
  title?: string;
  subtitle?: string;
  offers?: OfferItem[];
  onClose?: () => void;
  className?: string;
};

const defaultOffers: OfferItem[] = [
  {
    id: 1,
    title: "Spend $100 to get a free gift",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer1/160/160",
    href: "#",
  },
  {
    id: 2,
    title: "Buy 2 products get 20% discount",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer2/160/160",
    href: "#",
  },
  {
    id: 3,
    title: "Christmas Special Sale",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer3/160/160",
    href: "#",
  },
  {
    id: 4,
    title: "Free sample",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer4/160/160",
    href: "#",
  },
  {
    id: 5,
    title: "Buy 2 products get 20% discount",
    subtitle: "Get 1 gift for 100% OFF",
    imageUrl: "https://picsum.photos/seed/offer5/160/160",
    href: "#",
  },
];

function ExternalIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 text-gray-400"
      aria-hidden
    >
      <path d="M13 3a1 1 0 000 2h5.586l-7.293 7.293a1 1 0 101.414 1.414L20 6.414V12a1 1 0 102 0V4a1 1 0 00-1-1h-8z"></path>
      <path d="M5 5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4a1 1 0 10-2 0v4H5V7h4a1 1 0 000-2H5z"></path>
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const OffersWidget: React.FC<OffersWidgetProps> = ({
  title = "TODAY OFFERS",
  subtitle = "Claim these exclusive offers today",
  offers = defaultOffers,
  onClose,
  className = "",
}) => {
  return (
    <aside
      className={[
        "w-full max-w-sm rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5",
        className,
      ].join(" ")}
    >
      <header className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold tracking-widest text-gray-900">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close offers"
          className="ml-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500/30"
        >
          <CloseIcon />
        </button>
      </header>

      <div className="mt-3 max-h-[520px] overflow-y-auto pr-1">
        <ul className="space-y-3">
          {offers.map((offer) => (
            <li
              key={offer.id}
              className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition hover:border-gray-300"
            >
              <div className="flex gap-3">
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                  <img
                    src={offer.imageUrl}
                    alt="Offer"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {offer.title}
                      </p>
                      {offer.subtitle ? (
                        <p className="mt-0.5 truncate text-xs text-gray-500">
                          {offer.subtitle}
                        </p>
                      ) : null}
                    </div>
                    {offer.href ? (
                      <a
                        href={offer.href}
                        target="_blank"
                        rel="noreferrer"
                        className="-m-1 inline-flex rounded-md p-1 hover:bg-gray-50"
                        aria-label="Open offer details"
                      >
                        <ExternalIcon />
                      </a>
                    ) : (
                      <span className="h-5 w-5" />
                    )}
                  </div>

                  <div>
                    <a
                      href={offer.href || "#"}
                      className="inline-flex items-center justify-center rounded-md bg-gray-800 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-black"
                    >
                      Get offer
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default OffersWidget;
