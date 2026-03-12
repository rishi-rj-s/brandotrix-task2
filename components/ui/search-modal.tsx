'use client';

import React from 'react';
import {
	Modal,
	ModalContent,
	ModalTitle,
	ModalTrigger,
} from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command';
import { LucideIcon, SearchIcon, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';
import Link from 'next/link';

export type CommandItemData = {
	id: string;
	title: string;
	description: string;
	category: string;
	icon?: LucideIcon;
	shortcut?: string;
    href?: string;
};

type SearchModalProps = {
	children: React.ReactNode;
	data: CommandItemData[];
};

export function SearchModal({ children, data }: SearchModalProps) {
	const [open, setOpen] = React.useState(false);
	const [query, setQuery] = React.useState('');
    const debouncedQuery = useDebounce(query, 300);

	React.useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setOpen((open) => !open);
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

    // Manual filtering based on debounced query for better performance/customization
    const filteredData = React.useMemo(() => {
        if (!debouncedQuery) return data;
        const lowQuery = debouncedQuery.toLowerCase();
        return data.filter(item => 
            item.title.toLowerCase().includes(lowQuery) || 
            item.description.toLowerCase().includes(lowQuery) ||
            item.category.toLowerCase().includes(lowQuery)
        );
    }, [debouncedQuery, data]);

    const categories = Array.from(new Set(filteredData.map(item => item.category)));

	return (
		<Modal open={open} onOpenChange={setOpen}>
			<ModalTrigger asChild>{children}</ModalTrigger>
			<ModalContent className="p-1 border-[#EFFFFB]/10 max-w-2xl bg-[#272727] rounded-3xl overflow-hidden">
				<ModalTitle className="sr-only">Search</ModalTitle>
				<Command className="bg-[#272727] shadow-2xl overflow-hidden border-0">
					<CommandInput
						className={cn(
							'placeholder:text-[#EFFFFB]/20 flex h-16 w-full rounded-none bg-transparent py-4 text-lg outline-none text-[#EFFFFB] border-none focus:ring-0',
						)}
						placeholder="Search products, guides, and more..."
						value={query}
						onValueChange={setQuery}
					/>
					<CommandList className="max-h-[450px] min-h-[300px] px-2 md:px-4 pb-4">
						<CommandEmpty className="flex min-h-[300px] flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-300">
							<div className="size-16 rounded-3xl bg-[#EFFFFB]/5 flex items-center justify-center mb-6 border border-[#EFFFFB]/10">
                                <SearchIcon className="text-[#50D890] size-8 opacity-40" />
                            </div>
							<p className="text-[#EFFFFB]/60 mb-2 font-bold text-lg">
								No results found
							</p>
                            <p className="text-[#EFFFFB]/30 text-sm mb-6 max-w-[200px] text-center">
                                We couldn't find anything matching "<span className="text-[#4F98CA]">{query}</span>"
                            </p>
							<Button 
                                onClick={() => setQuery('')} 
                                variant="outline" 
                                size="sm" 
                                className="text-[#50D890] border-[#50D890]/20 bg-[#50D890]/5 hover:bg-[#50D890]/10 rounded-xl px-6"
                            >
								Try a different search
							</Button>
						</CommandEmpty>

                        {categories.map((category) => (
                            <CommandGroup 
                                key={category} 
                                heading={<span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4F98CA] ml-2 mb-2 block">{category}</span>}
                            >
                                {filteredData
                                    .filter(item => item.category === category)
                                    .slice(0, 8) // Limit items per category if needed
                                    .map((item, i) => (
                                        <CommandItem
                                            key={item.id}
                                            className="flex cursor-pointer items-center gap-4 py-3.5 px-4 transition-all rounded-2xl group data-[selected='true']:bg-[#EFFFFB]/5 data-[selected='true']:text-[#50D890]"
                                            value={item.title}
                                            onSelect={() => {
                                                setOpen(false);
                                                if (item.href) window.location.href = item.href;
                                            }}
                                        >
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFFFFB]/5 border border-[#EFFFFB]/5 text-[#4F98CA] group-hover:scale-110 group-hover:bg-[#50D890]/10 group-hover:text-[#50D890] transition-all">
                                                {item.icon ? <item.icon className="size-5" /> : <Sparkles className="size-5 opacity-40" />}
                                            </div>
                                            <div className="flex flex-col flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <p className="truncate text-sm font-bold text-[#EFFFFB] group-hover:text-[#50D890] transition-colors">
                                                        {item.title}
                                                    </p>
                                                    {item.shortcut && (
                                                        <span className="text-[9px] font-black bg-[#EFFFFB]/10 text-[#EFFFFB]/40 px-1.5 py-0.5 rounded border border-[#EFFFFB]/10">
                                                            {item.shortcut}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="truncate text-xs text-[#EFFFFB]/40 mt-1 font-medium italic">
                                                    {item.description}
                                                </p>
                                            </div>
                                            <ArrowRight className="size-4 opacity-0 group-hover:opacity-40 group-hover:translate-x-1 transition-all text-[#50D890]" />
                                        </CommandItem>
                                    ))}
                            </CommandGroup>
                        ))}
					</CommandList>
                    
                    {/* Footer for search */}
                    <div className="p-4 border-t border-[#EFFFFB]/5 bg-[#EFFFFB]/[0.02] flex items-center justify-between text-[10px] font-bold text-[#EFFFFB]/20 uppercase tracking-[0.2em]">
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1"><kbd className="bg-[#EFFFFB]/5 px-1 rounded flex border border-[#EFFFFB]/5">↑↓</kbd> Navigate</span>
                            <span className="flex items-center gap-1"><kbd className="bg-[#EFFFFB]/5 px-1 rounded flex border border-[#EFFFFB]/5">↵</kbd> Select</span>
                        </div>
                        <span className="text-[#50D890]/40">Greenergy Search System</span>
                    </div>
				</Command>
			</ModalContent>
		</Modal>
	);
}
