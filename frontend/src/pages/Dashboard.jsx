import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import StatsCards from "../components/dashboard/StatsCards";
import UploadBox from "../components/dashboard/UploadBox";
import RecentFilesTable from "../components/dashboard/RecentFilesTable";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardTopbar
        title="Dashboard"
        description="Upload, share, manage and track your files."
      />

      <StatsCards />
      <UploadBox />

      <div className="mt-6">
        <RecentFilesTable />
      </div>
    </DashboardLayout>
  );
}