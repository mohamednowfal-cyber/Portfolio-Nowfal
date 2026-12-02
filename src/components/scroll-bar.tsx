import { useEffect, useState } from 'react';

export const ScrollBar = () => {
	const [scrollProgress, setScrollProgress] = useState<number>(0);

	useEffect(() => {
		const handleScroll = () => {
			const scrollTop = window.scrollY;
			const docHeight =
				document.documentElement.scrollHeight - window.innerHeight;
			if (docHeight <= 0) {
				setScrollProgress(0);
				return;
			}
			const scrollPercent = (scrollTop / docHeight) * 100;
			setScrollProgress(Math.min(Math.max(scrollPercent, 0), 100));
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	return (
		<div
			className='top-scroll-progress-container'
			style={{ opacity: scrollProgress > 0 ? 1 : 0 }}
		>
			<div
				className='top-scroll-progress-bar'
				style={{ width: `${scrollProgress}%` }}
			>
				{scrollProgress > 0 && <div className='top-scroll-progress-glow'></div>}
			</div>
		</div>
	);
};
