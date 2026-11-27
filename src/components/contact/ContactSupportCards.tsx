import type { ReactNode } from "react";

const SupportCard = ({
  title,
  iconPath,
  children,
}: {
  title: string;
  iconPath: string;
  children: ReactNode;
}) => (
  <div className="mb-6 flex w-full px-3 sm:w-1/2 lg:mb-0 lg:w-1/4">
    <div className="flex w-full flex-col justify-between rounded-3xl border border-gray-200/80 bg-white/95 p-6 shadow-xl transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10 sm:p-7">
      <div>
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={iconPath}
            />
          </svg>
        </div>

        <h3 className="mb-1.5 font-inter text-base font-bold text-gray-900">
          {title}
        </h3>

        {children}
      </div>
    </div>
  </div>
);

const ContactSupportCards = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/60 py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-stretch -mx-3">
          <SupportCard
            title="Email Support"
            iconPath="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          >
            <a
              href="mailto:support@textsense.ai"
              className="block text-xs font-medium text-gray-600 transition-colors hover:text-indigo-600 sm:text-sm"
            >
              support@textsense.ai
            </a>
          </SupportCard>

          <SupportCard
            title="Sales Enquiries"
            iconPath="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          >
            <a
              href="mailto:sales@textsense.ai"
              className="block text-xs font-medium text-gray-600 transition-colors hover:text-indigo-600 sm:text-sm"
            >
              sales@textsense.ai
            </a>
          </SupportCard>

          <SupportCard
            title="Business Hours"
            iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          >
            <p className="text-xs font-medium text-gray-600 sm:text-sm">
              Monday&ndash;Friday, 9 AM&ndash;6 PM
            </p>
          </SupportCard>

          <SupportCard
            title="Response Time"
            iconPath="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          >
            <p className="text-xs font-medium text-gray-600 sm:text-sm">
              Within 24 business hours
            </p>
          </SupportCard>
        </div>
      </div>
    </section>
  );
};

export default ContactSupportCards;
