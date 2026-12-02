import { useEffect, useRef, useState } from 'react';

type AnimatedProjectTitleProps = {
	title: string;
	className?: string;
};

export const AnimatedProjectTitle = ({
	title,
	className = '',
}: AnimatedProjectTitleProps) => {
	const [hasAnimated, setHasAnimated] = useState(false);
	const ref = useRef<HTMLHeadingElement>(null);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setHasAnimated(true);
					observer.disconnect();
				}
			},
			{
				threshold: 0.1,
				rootMargin: '0px 0px -30px 0px',
			},
		);

		observer.observe(element);

		return () => {
			observer.disconnect();
		};
	}, []);

	const words = title.split(' ');
	let runningIndex = 0;

	return (
		<h2
			ref={ref}
			aria-label={title}
			className={`designation project-heading ${hasAnimated ? 'is-animated' : ''} ${className}`.trim()}
		>
			<span aria-hidden='true'>
				{words.map((word, wordIndex) => {
					const wordChars = word.split('');
					return (
						<span
							key={wordIndex}
							className='project-heading-word'
						>
							{wordChars.map((char) => {
								const delay = runningIndex * 0.018; // 18ms per letter for fast, smooth reveal
								runningIndex++;
								return (
									<span
										key={`${wordIndex}-${runningIndex}`}
										className='project-heading-char'
										style={
											{
												'--char-delay': `${delay}s`,
											} as React.CSSProperties
										}
									>
										{char}
									</span>
								);
							})}
							{wordIndex < words.length - 1 && (
								<span className='project-heading-space'>&nbsp;</span>
							)}
						</span>
					);
				})}
			</span>
		</h2>
	);
};
