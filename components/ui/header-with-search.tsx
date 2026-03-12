'use client';

import React from 'react';
import Link from 'next/link';
import { 
    Grid2x2PlusIcon, 
    MenuIcon, 
    SearchIcon, 
    Zap, 
    Wind, 
    Battery, 
    Sun, 
    BookOpen, 
    LifeBuoy, 
    ShoppingBag, 
    Rocket,
	ArrowRight
} from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { type CommandItemData, SearchModal } from '@/components/ui/search-modal';
import { products } from '@/lib/products';
import { useCart } from '@/context/CartContext';

export function Header() {
	const [open, setOpen] = React.useState(false);
    const { cartCount } = useCart();

    // Map products to command items
    const productItems: CommandItemData[] = products.map(p => ({
        id: p.id,
        title: p.name,
        description: p.description.slice(0, 60) + '...',
        category: 'Products',
        icon: ShoppingBag,
        href: `/products/${p.id}`,
    }));

    // Merge with static guides/blogs
	const searchItems: CommandItemData[] = [
        ...productItems,
		{
			id: 'blog-1',
			title: 'Solar Panels vs Wind Turbines',
			description: 'Deciding what is right for your home energy needs.',
			category: 'Guides',
            icon: Sun,
		},
		{
			id: 'blog-2',
			title: 'Maintenance Tips',
			description: 'Keep your inverters running optimally year-round.',
			category: 'Support',
            icon: LifeBuoy,
		},
		{
			id: 'blog-3',
			title: 'Renewable Rebates 2026',
			description: 'How to save money with upcoming tax incentives.',
			category: 'Finance',
            icon: Zap,
		},
		{
			id: 'blog-4',
			title: 'Off-Grid Cabin Setup',
			description: 'Build a sustainable getaway with hybrid systems.',
			category: 'Guides',
            icon: Wind,
		},
	];

	const navLinks = [
		{ label: 'Home', href: '/' },
		{ label: 'Products', href: '/products' },
	];

	return (
		<header
			className={cn(
				'sticky top-0 z-50 w-full backdrop-blur-2xl transition-all duration-300',
				'bg-[#272727]/80 supports-[backdrop-filter]:bg-[#272727]/70',
			)}
		>
			<nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-12">
                {/* Brand Logo */}
				<Link href="/" className="flex items-center gap-3 group transition-all duration-500">
					<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#50D890] to-[#4F98CA] shadow-lg shadow-[#50D890]/20 group-hover:rotate-[15deg] group-hover:scale-110 transition-all">
						<Wind className="size-6 text-[#272727]" />
					</div>
					<p className="font-black text-2xl tracking-tighter text-[#EFFFFB]">
						Green<span className="text-[#50D890]">ergy.</span>
					</p>
				</Link>

				<div className="flex items-center gap-6">
                    {/* Desktop Navigation */}
					<div className="hidden items-center gap-2 lg:flex">
						{navLinks.map((link) => (
							<Link
								key={link.label}
								className={cn(
									buttonVariants({ variant: 'ghost' }),
									"text-[#EFFFFB]/60 hover:text-[#50D890] hover:bg-[#50D890]/5 font-bold uppercase tracking-widest text-[10px] transition-all"
								)}
								href={link.href}
							>
								{link.label}
							</Link>
						))}
					</div>

                    {/* Right Container: Search + Cart + Mobile Menu */}
					<div className="flex items-center gap-3">
						<SearchModal data={searchItems}>
							<Button
								variant="outline"
								className="relative h-11 px-4 md:w-72 w-11 md:justify-between justify-center rounded-2xl border-[#EFFFFB]/10 bg-[#272727] hover:bg-[#EFFFFB]/5 hover:border-[#50D890]/20 transition-all active:scale-[0.98] group"
							>
								<div className="flex items-center gap-3">
									<SearchIcon className="size-4 text-[#50D890]/40 group-hover:text-[#50D890] transition-colors" />
									<span className="hidden md:inline-flex text-[#EFFFFB]/30 text-xs font-bold uppercase tracking-widest group-hover:text-[#EFFFFB]/60 transition-colors">Omni Search</span>
								</div>
								<div className="hidden md:flex items-center gap-1.5 rounded-lg bg-[#EFFFFB]/5 px-2 py-1 border border-[#EFFFFB]/10 group-hover:border-[#50D890]/30 transition-colors">
									<span className="text-[10px] font-black text-[#EFFFFB]/20">⌘</span>
									<span className="text-[10px] font-black text-[#EFFFFB]/20">K</span>
								</div>
							</Button>
						</SearchModal>

                        {/* Desktop Cart Button */}
                        <Link
                            href="/cart"
                            className={cn(
                                buttonVariants({ variant: 'outline' }),
                                "hidden h-11 px-4 rounded-2xl border-[#EFFFFB]/10 bg-[#272727] hover:bg-[#EFFFFB]/5 hover:border-[#50D890]/20 transition-all active:scale-[0.98] relative lg:flex items-center gap-3 group"
                            )}
                        >
                            <ShoppingBag className="size-4 text-[#50D890]/40 group-hover:text-[#50D890] transition-colors" />
                            <span className="text-[#EFFFFB]/30 text-xs font-bold uppercase tracking-widest group-hover:text-[#EFFFFB]/60 transition-colors">Cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#4F98CA] px-1.5 text-[10px] font-black text-[#EFFFFB] shadow-lg shadow-[#4F98CA]/30">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Mobile Navigation Trigger */}
						<Sheet open={open} onOpenChange={setOpen}>
							<Button
								size="icon"
								variant="outline"
								onClick={() => setOpen(!open)}
								className="lg:hidden h-11 w-11 rounded-2xl border-[#EFFFFB]/10 bg-[#272727] hover:bg-[#EFFFFB]/5 hover:text-[#50D890] transition-all"
							>
								<MenuIcon className="size-5" />
							</Button>
							<SheetContent
								className="bg-[#272727]/98 border-[#EFFFFB]/5 border-l gap-0 backdrop-blur-3xl shadow-2xl p-0"
								showClose={true}
								side="right"
							>
								<div className="flex flex-col h-full">
                                    {/* Sidebar Header */}
                                    <div className="pt-20 pb-10 px-8 border-b border-[#EFFFFB]/5">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#50D890] to-[#4F98CA] shadow-lg shadow-[#50D890]/10">
                                                <Wind className="size-6 text-[#272727]" />
                                            </div>
                                            <p className="font-black text-2xl tracking-tighter text-[#EFFFFB]">
                                                Green<span className="text-[#50D890]">ergy.</span>
                                            </p>
                                        </div>
                                        <p className="text-[10px] font-black text-[#EFFFFB]/20 uppercase tracking-[0.3em] pl-1">
                                            Premium Sustainable Energy
                                        </p>
                                    </div>

									<div className="flex-1 px-4 py-8 space-y-2">
										<p className="text-[10px] font-black text-[#4F98CA] uppercase tracking-[0.3em] mb-4 pl-4 opacity-40">Main Menu</p>
										{navLinks.map((link) => (
											<Link
												key={link.label}
												onClick={() => setOpen(false)}
												className={cn(
													buttonVariants({
														variant: 'ghost',
														className: 'justify-start h-14 rounded-2xl text-lg px-6 font-bold tracking-tight',
													}),
													"text-[#EFFFFB]/70 hover:bg-[#50D890]/10 hover:text-[#50D890] transition-all group w-full"
												)}
												href={link.href}
											>
												{link.label}
                                                <ArrowRight className="ml-auto size-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
											</Link>
										))}
                                        <Link
                                            href="/cart"
                                            onClick={() => setOpen(false)}
                                            className={cn(
                                                buttonVariants({
                                                    variant: 'ghost',
                                                    className: 'justify-start h-14 rounded-2xl text-lg px-6 font-bold tracking-tight',
                                                }),
                                                "text-[#EFFFFB]/70 hover:bg-[#50D890]/10 hover:text-[#50D890] transition-all flex items-center gap-4 group w-full"
                                            )}
                                        >
                                            <div className="relative">
                                                <ShoppingBag className="size-6 text-[#EFFFFB]/40 group-hover:text-[#50D890]" />
                                                {cartCount > 0 && (
                                                    <span className="absolute -top-1 -right-2 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#4F98CA] px-1 text-[9px] font-black text-[#EFFFFB]">
                                                        {cartCount}
                                                    </span>
                                                )}
                                            </div>
                                            Cart
                                            <ArrowRight className="ml-auto size-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                        </Link>
									</div>

                                    {/* Sidebar Footer */}
                                    <div className="p-8 border-t border-[#EFFFFB]/5 bg-[#EFFFFB]/[0.02]">
                                        <div className="flex items-center gap-2 text-[#EFFFFB]/20">
                                            <Zap className="size-3" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">v1.2.4 Deployment</span>
                                        </div>
                                    </div>
								</div>
							</SheetContent>
						</Sheet>
					</div>
				</div>
			</nav>
		</header>
	);
}
