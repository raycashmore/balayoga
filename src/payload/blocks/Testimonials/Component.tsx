'use client';

import { NavButton } from '@/app/_components/nav-button';
import { PositionIndicator } from '@/app/_components/position-indicator';
import { SectionTitle } from '@/app/_components/section-title';
import { useSwipeGestures } from '@/app/_hooks/useSwipeGestures';
import type { TestimonialsBlockProps } from '@/payload-types';
import { TestimonialCard } from '@/payload/blocks/Testimonials/TestimonialCard';
import type React from 'react';
import { useEffect, useState } from 'react';

type Props = {
	className?: string;
} & TestimonialsBlockProps;

export function TestimonialsBlock({ title, testimonials }: Props) {
	const [activeIndex, setActiveIndex] = useState(0);
	const [enableSwipe, setEnableSwipe] = useState(false);

	useEffect(() => {
		const mediaQuery = window.matchMedia('(min-width: 768px)');
		const updateSwipeEnabled = () => setEnableSwipe(mediaQuery.matches);

		updateSwipeEnabled();
		mediaQuery.addEventListener('change', updateSwipeEnabled);

		return () => {
			mediaQuery.removeEventListener('change', updateSwipeEnabled);
		};
	}, []);

	useSwipeGestures({
		onSwipeLeft: () => {
			if (!testimonials) return;
			if (activeIndex < testimonials?.length - 1) {
				handleNext();
			}
		},
		onSwipeRight: () => {
			if (activeIndex > 0) {
				handlePrev();
			}
		},
		threshold: 50,
		enabled: enableSwipe
	});

	const handlePrev = () => {
		setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
	};

	const handleNext = () => {
		if (!testimonials) return;
		setActiveIndex((prev) => (prev < testimonials?.length - 1 ? prev + 1 : prev));
	};

	const handleSelect = (index: number) => {
		setActiveIndex(index);
	};

	if (!testimonials || testimonials.length === 0) return null;

	return (
		<section id="testimonials" className="scroll-mt-24">
			<SectionTitle className="mb-6 px-6 text-white md:mb-8 md:px-12">{title}</SectionTitle>
			<div className="mx-auto max-w-7xl">
				<div className="relative">
					<div className="overflow-visible">
						<div
							className="transform-testimonial gap-8 transition-transform duration-[400ms] ease-in-out md:flex md:has-[[aria-expanded=true]]:items-start"
							style={
								{
									'--active-index': activeIndex,
									transform: `translateX(-${activeIndex * 100}%)`
								} as React.CSSProperties
							}
						>
							{testimonials.map((testimonial) => (
								<div key={testimonial.id} className="mb-4 w-full md:mb-0 md:w-[70%] md:flex-shrink-0">
									<TestimonialCard testimony={testimonial}></TestimonialCard>
								</div>
							))}
						</div>
					</div>

					<div className="mt-8 hidden items-center justify-center gap-8 md:flex">
						<NavButton direction="prev" onClick={handlePrev} disabled={activeIndex === 0} />
						<PositionIndicator total={testimonials.length} current={activeIndex} onSelect={handleSelect} />
						<NavButton direction="next" onClick={handleNext} disabled={activeIndex === testimonials.length - 1} />
					</div>
				</div>
			</div>
		</section>
	);
}
