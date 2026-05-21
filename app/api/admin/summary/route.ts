import { dashboardMetrics, dashboardTables } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    metrics: dashboardMetrics,
    tables: dashboardTables
  });
}
