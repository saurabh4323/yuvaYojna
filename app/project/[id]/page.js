import { notFound } from "next/navigation";
import { headers } from "next/headers";

async function fetchProject(baseUrl, id) {
	const res = await fetch(`${baseUrl}/api/project/${id}`, { cache: "no-store" });
	if (!res.ok) return null;
	const data = await res.json();
	return data.project || null;
}

export default async function ProjectDetailPage({ params }) {
	const hdrs = await headers();
	const host = hdrs.get("host") || "localhost:3000";
	const protocol = host.includes("localhost") || host.startsWith("127.") ? "http" : "https";
	const baseUrl = `${protocol}://${host}`;
	const { id } = await params;
	const project = await fetchProject(baseUrl, id);
	if (!project) return notFound();
	return (
		<div className="max-w-3xl mx-auto p-6 bg-white">
			<h1 className="text-2xl font-semibold text-gray-900">{project.title}</h1>
			{project.imageUrl && <img src={project.imageUrl} alt={project.title} className="mt-4 rounded w-full h-64 object-cover" />}
			<p className="mt-4 text-gray-700">{project.description}</p>
			<div className="flex flex-wrap gap-2 mt-3">
				{(project.tags || []).map(tag => (
					<span key={tag} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded border border-green-200">{tag}</span>
				))}
			</div>
			<div className="flex gap-4 mt-5">
				{project?.links?.code && <a className="text-green-700" href={project.links.code} target="_blank">Code</a>}
				{project?.links?.demo && <a className="text-green-700" href={project.links.demo} target="_blank">Demo</a>}
			</div>
		</div>
	);
}
