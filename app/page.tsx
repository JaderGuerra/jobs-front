import { FilterJobs } from "./jobs/components/FilterJobs";
import { ListJobs } from "./jobs/components/ListJobs";
import { Header } from "./shared/components/Header";

export default function Home() {
  return (
    <main className="w-full max-w-4xl mx-auto">
      <Header />
      <div className="p-4 flex flex-col gap-2 lg:p-6">
        <FilterJobs />
        <ListJobs />
      </div>
    </main>
  );
}
