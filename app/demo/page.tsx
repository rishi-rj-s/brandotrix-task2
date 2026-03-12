import { Header } from "@/components/ui/header-with-search";
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Compass, Leaf, ArrowRight } from 'lucide-react';

export default function DemoPage() {
	return (
		<div className="relative min-h-screen w-full bg-[#272727] selection:bg-[#50D890]/30 selection:text-[#EFFFFB]">
			{/* The New Header Component */}
			<Header />

			<main className="mx-auto max-w-5xl px-6 pt-24 pb-32 relative z-10">
				{/* Success Badge */}
				<div className="mb-10 flex animate-fade-in-down items-center gap-2 rounded-full bg-[#50D890]/5 px-4 py-2 border border-[#50D890]/10 w-fit backdrop-blur-sm self-center justify-self-center mx-auto">
					<div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#50D890]/20 text-[#50D890]">
						<Leaf className="size-3" />
					</div>
					<span className="text-[11px] font-bold uppercase tracking-widest text-[#50D890]">Sustainable Search Demo</span>
				</div>

				{/* Hero Content */}
				<div className="text-center mb-20 animate-fade-in-up">
					<h1 className="text-5xl font-extrabold text-[#EFFFFB] sm:text-7xl tracking-tighter mb-8 leading-[1.05]">
						Search for a{' '}
						<span className="bg-gradient-to-r from-[#50D890] via-[#4F98CA] to-[#50D890] bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-x_3s_linear_infinite]">
							Brighter Tomorrow.
						</span>
					</h1>
					<p className="mx-auto max-w-2xl text-lg text-[#EFFFFB]/60 leading-relaxed mb-10">
						This demo showcases the newly integrated header with a high-performance search modal, fully responsive navigation, and a strict adherence to our 4-color sustainable palette.
					</p>

					<div className="flex flex-col sm:flex-row items-center justify-center gap-6">
						<button className="h-12 px-8 rounded-xl bg-[#50D890] text-[#272727] font-bold text-sm shadow-xl shadow-[#50D890]/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer">
							Experience Search
							<ArrowRight className="size-4" />
						</button>
						<Link href="/products" className="h-12 px-8 rounded-xl bg-[#EFFFFB]/5 text-[#EFFFFB] font-bold text-sm border border-[#EFFFFB]/10 hover:bg-[#EFFFFB]/10 hover:border-[#EFFFFB]/20 transition-all flex items-center gap-2">
							View Official Store
							<Compass className="size-4 opacity-60" />
						</Link>
					</div>
				</div>

				{/* Feature Preview Sections */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up [animation-delay:200ms]">
					<div className="rounded-3xl border border-[#EFFFFB]/5 bg-[#EFFFFB]/[0.02] p-8 backdrop-blur-2xl hover:border-[#50D890]/20 transition-all group">
						<div className="h-12 w-12 rounded-2xl bg-[#50D890]/10 flex items-center justify-center mb-6 group-hover:bg-[#50D890]/20 transition-colors">
							<Grid2x2PlusIcon className="size-6 text-[#50D890]" />
						</div>
						<h3 className="text-xl font-bold text-[#EFFFFB] mb-3">Omni-Search Interface</h3>
						<p className="text-[#EFFFFB]/50 text-sm leading-relaxed">
							Accessible via <kbd className="bg-[#EFFFFB]/10 px-1.5 py-0.5 rounded border border-[#EFFFFB]/10 font-mono text-xs">⌘K</kbd>, the command-line search allows users to find products and guides instantly with fuzzy matching.
						</p>
					</div>

					<div className="rounded-3xl border border-[#EFFFFB]/5 bg-[#EFFFFB]/[0.02] p-8 backdrop-blur-2xl hover:border-[#4F98CA]/20 transition-all group">
						<div className="h-12 w-12 rounded-2xl bg-[#4F98CA]/10 flex items-center justify-center mb-6 group-hover:bg-[#4F98CA]/20 transition-colors">
							<MenuIcon className="size-6 text-[#4F98CA]" />
						</div>
						<h3 className="text-xl font-bold text-[#EFFFFB] mb-3">Responsive Drawer</h3>
						<p className="text-[#EFFFFB]/50 text-sm leading-relaxed">
							On mobile, navigation collapses into a smooth, spring-animated side sheet with optimized touch targets and secondary action footers.
						</p>
					</div>
				</div>
			</main>

			{/* Background Visual Effects */}
			<div
				aria-hidden="true"
				className={cn(
					'absolute inset-0 -z-10 size-full pointer-events-none opacity-40',
					'bg-[radial-gradient(color-mix(in_oklab,#EFFFFB,transparent_70%)_1px,transparent_1px)]',
					'bg-[size:24px_24px]',
				)}
			/>
			<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#50D890]/10 to-transparent blur-[120px] pointer-events-none -z-10" />
		</div>
	);
  }

function Grid2x2PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

function MenuIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  )
}
