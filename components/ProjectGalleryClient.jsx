"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDaisyTheme } from '@/context/DaisyThemeContext';

const sortOptions = [
	{ id: "latest", label: "Latest" },
	{ id: "oldest", label: "Oldest" },
	{ id: "title", label: "Title" },
];

export default function ProjectGalleryClient({ projects = [] }) {
	const { theme } = useDaisyTheme();
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [mounted, setMounted] = useState(false);
	
	const allTags = useMemo(() => {
		const set = new Set();
		for (const p of projects) (p.tags || []).forEach(t => set.add(t));
		return ["All", ...Array.from(set)];
	}, [projects]);
	const [tag, setTag] = useState("All");
	const [sortBy, setSortBy] = useState("latest");
	const [layout, setLayout] = useState("grid");

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		let list = projects.filter(p => {
			const matchesQuery = !q || [p.title, p.description, ...(p.tags || [])]
				.filter(Boolean)
				.some(v => String(v).toLowerCase().includes(q));
			const matchesTag = tag === "All" || (p.tags || []).includes(tag);
			return matchesQuery && matchesTag;
		});
		list = [...list].sort((a, b) => {
			if (sortBy === "title") return (a.title || '').localeCompare(b.title || '');
			const ad = new Date(a.createdAt || 0).getTime();
			const bd = new Date(b.createdAt || 0).getTime();
			return sortBy === "oldest" ? ad - bd : bd - ad;
		});
		return list;
	}, [projects, query, tag, sortBy]);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Don't render until mounted to avoid hydration issues
	if (!mounted) {
		return <div className="min-h-screen bg-gray-50 animate-pulse"></div>;
	}

	function Card({ p }) {
		return (
			<div 
				onClick={() => router.push(`/project/${p.id}`)} 
				className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-emerald-200 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-50 hover:-translate-y-1"
			>
				<div className="relative overflow-hidden">
					{p.imageUrl ? (
						<img 
							src={p.imageUrl} 
							alt={p.title} 
							className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105" 
						/>
					) : (
						<div className="w-full h-56 bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
							<div className="text-emerald-300 text-6xl">📁</div>
						</div>
					)}
					<div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
				</div>
				
				<div className="p-6">
					<h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors duration-200">
						{p.title}
					</h3>
					<p className="text-gray-600 leading-relaxed line-clamp-3 mb-4">
						{p.description}
					</p>
					
					{(p.tags || []).length > 0 && (
						<div className="flex flex-wrap gap-2 mb-5">
							{(p.tags || []).map(tag => (
								<span 
									key={tag} 
									className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 transition-colors duration-200"
								>
									{tag}
								</span>
							))}
						</div>
					)}
					
					{(p?.links?.code || p?.links?.demo) && (
						<div className="flex gap-3 pt-4 border-t border-gray-50">
							{p?.links?.code && (
								<a 
									className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-sm font-medium transition-colors duration-200" 
									href={p.links.code} 
									target="_blank" 
									onClick={e => e.stopPropagation()}
								>
									<span className="text-base">💻</span>
									Code
								</a>
							)}
							{p?.links?.demo && (
								<a 
									className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-sm font-medium transition-colors duration-200" 
									href={p.links.demo} 
									target="_blank" 
									onClick={e => e.stopPropagation()}
								>
									<span className="text-base">🚀</span>
									Demo
								</a>
							)}
						</div>
					)}
				</div>
			</div>
		);
	}

	const gridClass = layout === "grid" 
		? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8" 
		: "space-y-6";

	return (
		<>
			<style jsx>{`
				.gallery-container[data-theme="${theme}"] {
					background: hsl(var(--b1));
					color: hsl(var(--bc));
					min-height: 100vh;
				}
				.gallery-container[data-theme="${theme}"] .bg-gradient-to-br {
					background: linear-gradient(135deg, hsl(var(--b1)), hsl(var(--b2))) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-white {
					background: hsl(var(--b2)) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-gray-50 {
					background: hsl(var(--b1)) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-gray-100 {
					background: hsl(var(--n) / 0.1) !important;
				}
				.gallery-container[data-theme="${theme}"] .text-gray-900 {
					color: hsl(var(--bc)) !important;
				}
				.gallery-container[data-theme="${theme}"] .text-gray-700 {
					color: hsl(var(--bc) / 0.8) !important;
				}
				.gallery-container[data-theme="${theme}"] .text-gray-600 {
					color: hsl(var(--bc) / 0.7) !important;
				}
				.gallery-container[data-theme="${theme}"] .text-gray-400 {
					color: hsl(var(--bc) / 0.5) !important;
				}
				.gallery-container[data-theme="${theme}"] .border-gray-100 {
					border-color: hsl(var(--bc) / 0.1) !important;
				}
				.gallery-container[data-theme="${theme}"] .border-gray-200 {
					border-color: hsl(var(--bc) / 0.15) !important;
				}
				.gallery-container[data-theme="${theme}"] .border-gray-50 {
					border-color: hsl(var(--bc) / 0.05) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-white\\/70 {
					background: hsl(var(--b2) / 0.7) !important;
				}
				.gallery-container[data-theme="${theme}"] .shadow-lg {
					box-shadow: 0 10px 15px -3px hsl(var(--bc) / 0.1), 0 4px 6px -2px hsl(var(--bc) / 0.05) !important;
				}
				.gallery-container[data-theme="${theme}"] .shadow-xl {
					box-shadow: 0 20px 25px -5px hsl(var(--bc) / 0.1), 0 10px 10px -5px hsl(var(--bc) / 0.04) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-emerald-600 {
					background: hsl(var(--p)) !important;
				}
				.gallery-container[data-theme="${theme}"] .hover\\:bg-emerald-700:hover {
					background: hsl(var(--p) / 0.8) !important;
				}
				.gallery-container[data-theme="${theme}"] .text-emerald-600 {
					color: hsl(var(--p)) !important;
				}
				.gallery-container[data-theme="${theme}"] .text-emerald-700 {
					color: hsl(var(--p) / 0.8) !important;
				}
				.gallery-container[data-theme="${theme}"] .hover\\:text-emerald-700:hover {
					color: hsl(var(--p) / 0.8) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-emerald-50 {
					background: hsl(var(--p) / 0.1) !important;
				}
				.gallery-container[data-theme="${theme}"] .border-emerald-100 {
					border-color: hsl(var(--p) / 0.15) !important;
				}
				.gallery-container[data-theme="${theme}"] .border-emerald-200 {
					border-color: hsl(var(--p) / 0.2) !important;
				}
				.gallery-container[data-theme="${theme}"] .hover\\:border-emerald-200:hover {
					border-color: hsl(var(--p) / 0.2) !important;
				}
				.gallery-container[data-theme="${theme}"] .hover\\:bg-emerald-100:hover {
					background: hsl(var(--p) / 0.15) !important;
				}
				.gallery-container[data-theme="${theme}"] .focus\\:ring-emerald-500:focus {
					--tw-ring-color: hsl(var(--p)) !important;
				}
				.gallery-container[data-theme="${theme}"] .bg-gradient-to-r {
					background: linear-gradient(to right, hsl(var(--bc)), hsl(var(--p))) !important;
					-webkit-background-clip: text !important;
					background-clip: text !important;
				}
				.gallery-container[data-theme="${theme}"] .placeholder-gray-400::placeholder {
					color: hsl(var(--bc) / 0.5) !important;
				}
				.gallery-container[data-theme="${theme}"] .shadow-emerald-600\\/25 {
					box-shadow: 0 10px 15px -3px hsl(var(--p) / 0.25), 0 4px 6px -2px hsl(var(--p) / 0.05) !important;
				}
				.gallery-container[data-theme="${theme}"] .hover\\:shadow-emerald-600\\/30:hover {
					box-shadow: 0 20px 25px -5px hsl(var(--p) / 0.30), 0 10px 10px -5px hsl(var(--p) / 0.1) !important;
				}
				.gallery-container[data-theme="${theme}"] .shadow-emerald-50 {
					box-shadow: 0 20px 25px -5px hsl(var(--p) / 0.05), 0 10px 10px -5px hsl(var(--p) / 0.02) !important;
				}
				.gallery-container[data-theme="${theme}"] .hover\\:shadow-emerald-50:hover {
					box-shadow: 0 20px 25px -5px hsl(var(--p) / 0.05), 0 10px 10px -5px hsl(var(--p) / 0.02) !important;
				}
				.gallery-container[data-theme="${theme}"] .shadow-gray-100\\/50 {
					box-shadow: 0 10px 15px -3px hsl(var(--bc) / 0.05), 0 4px 6px -2px hsl(var(--bc) / 0.025) !important;
				}
			`}</style>

			<div className="gallery-container" data-theme={theme}>
				<div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30">
					<div className="max-w-7xl mx-auto p-8">
						{/* Header */}
						<div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
							<div>
								<h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-emerald-700 bg-clip-text text-transparent mb-2">
									Student Project Gallery
								</h1>
								<p className="text-gray-600">Discover amazing projects from talented students</p>
							</div>
							<a 
								href="/project/submit" 
								className="mt-6 md:mt-0 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/30 transition-all duration-200 hover:-translate-y-0.5"
							>
								<span className="text-lg">✨</span>
								Submit Project
							</a>
						</div>

						{/* Search and Filters */}
						<div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-gray-100 shadow-lg shadow-gray-100/50">
							<div className="flex flex-col lg:flex-row gap-4">
								{/* Search */}
								<div className="flex-1">
									<div className="relative">
										<input
											value={query}
											onChange={e => setQuery(e.target.value)}
											placeholder="Search projects, authors, technologies..."
											className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
										/>
										<span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
									</div>
								</div>
								
								{/* Filters */}
								<div className="flex flex-wrap items-center gap-3">
									<select 
										value={tag} 
										onChange={e => setTag(e.target.value)} 
										className="bg-white border border-gray-200 rounded-xl px-4 py-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 min-w-[140px]"
									>
										{allTags.map(t => (
											<option key={t} value={t}>{t === "All" ? "All Tags" : t}</option>
										))}
									</select>
									
									<select 
										value={sortBy} 
										onChange={e => setSortBy(e.target.value)} 
										className="bg-white border border-gray-200 rounded-xl px-4 py-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 min-w-[120px]"
									>
										{sortOptions.map(o => (
											<option key={o.id} value={o.id}>{o.label}</option>
										))}
									</select>
									
									{/* Layout Toggle */}
									<div className="bg-gray-100 rounded-xl p-1 flex">
										<button 
											onClick={() => setLayout("grid")} 
											className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
												layout === "grid" 
													? "bg-emerald-600 text-white shadow-lg" 
													: "text-gray-600 hover:text-gray-900"
											}`}
										>
											<span className="text-base">▦</span>
										</button>
										<button 
											onClick={() => setLayout("list")} 
											className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
												layout === "list" 
													? "bg-emerald-600 text-white shadow-lg" 
													: "text-gray-600 hover:text-gray-900"
											}`}
										>
											<span className="text-base">≡</span>
										</button>
									</div>
								</div>
							</div>
						</div>

						{/* Results Count */}
						<div className="flex items-center justify-between mb-8">
							<p className="text-gray-600 font-medium">
								<span className="text-emerald-600 font-bold">{filtered.length} </span> projects found
							</p>
						</div>

						{/* Projects Grid/List */}
						<div className={gridClass}>
							{filtered.map(p => (
								layout === "grid" ? (
									<Card key={p.id} p={p} />
								) : (
									<div 
										key={p.id} 
										className="group bg-white rounded-2xl p-6 flex gap-6 border border-gray-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-50 transition-all duration-300 cursor-pointer"
										onClick={() => router.push(`/project/${p.id}`)}
									>
										<div className="flex-shrink-0">
											{p.imageUrl ? (
												<img 
													src={p.imageUrl} 
													alt={p.title} 
													className="h-32 w-48 object-cover rounded-xl transition-transform duration-300 group-hover:scale-105" 
												/>
											) : (
												<div className="h-32 w-48 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl flex items-center justify-center">
													<span className="text-emerald-300 text-4xl">📁</span>
												</div>
											)}
										</div>
										
										<div className="flex-1 min-w-0">
											<h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors duration-200">
												{p.title}
											</h3>
											<p className="text-gray-600 line-clamp-2 mb-4 leading-relaxed">
												{p.description}
											</p>
											
											{(p.tags || []).length > 0 && (
												<div className="flex flex-wrap gap-2">
													{(p.tags || []).map(tag => (
														<span 
															key={tag} 
															className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100"
														>
															{tag}
														</span>
													))}
												</div>
											)}
										</div>
										
										{(p?.links?.code || p?.links?.demo) && (
											<div className="flex flex-col justify-center gap-3">
												{p?.links?.code && (
													<a 
														className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200" 
														href={p.links.code} 
														target="_blank"
														onClick={e => e.stopPropagation()}
													>
														<span>💻</span>
														Code
													</a>
												)}
												{p?.links?.demo && (
													<a 
														className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200" 
														href={p.links.demo} 
														target="_blank"
														onClick={e => e.stopPropagation()}
													>
														<span>🚀</span>
														Demo
													</a>
												)}
											</div>
										)}
									</div>
								)
							))}
						</div>

						{/* Empty State */}
						{filtered.length === 0 && (
							<div className="text-center py-16">
								<div className="text-6xl mb-4">🔍</div>
								<h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
								<p className="text-gray-600">Try adjusting your search criteria or filters</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</>
	);
}