import TimelineMDX from "@/content/timeline.mdx";

export const metadata = { title: "Timeline | Ben Wong" };

export default function TimelinePage() {
  return (
    <div className="container-custom py-12">
      <h1 className="mb-4">Project & career timeline</h1>
      <p className="mb-8">Builds, experiments, and milestones from my work.</p>
      <div className="mt-12">
        <TimelineMDX />
      </div>
    </div>
  );
}
