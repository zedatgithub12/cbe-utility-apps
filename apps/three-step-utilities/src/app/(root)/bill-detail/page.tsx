"use client";

import dynamic from "next/dynamic";

const BillDetail = dynamic(() => import("@/features/bill-detail"), {
  ssr: false,
});

export default function Page() {
  return <BillDetail />;
}
