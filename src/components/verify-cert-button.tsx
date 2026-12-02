import { HiOutlineExternalLink } from 'react-icons/hi';

type VerifyCertButtonProps = {
	href: string;
};

export const VerifyCertButton = ({ href }: VerifyCertButtonProps) => {
	return (
		<div className='verify-cert-wrapper'>
			<a
				href={href}
				target='_blank'
				rel='noopener noreferrer'
				className='blob-btn'
			>
				<HiOutlineExternalLink size={18} />
				<span>Verify The Certificate</span>
				<span className='blob-btn__inner'>
					<span className='blob-btn__blobs'>
						<span className='blob-btn__blob'></span>
						<span className='blob-btn__blob'></span>
						<span className='blob-btn__blob'></span>
						<span className='blob-btn__blob'></span>
					</span>
				</span>
			</a>
		</div>
	);
};
