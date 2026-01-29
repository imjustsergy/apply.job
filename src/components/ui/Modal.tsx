import { useEffect, type ReactNode } from 'react';

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
	children: ReactNode;
	showCloseButton?: boolean;
}

export default function Modal({
	isOpen,
	onClose,
	title,
	size = 'md',
	children,
	showCloseButton = true,
}: ModalProps) {
	// Close on ESC key
	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && isOpen) {
				onClose();
			}
		};

		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [isOpen, onClose]);

	// Prevent body scroll when modal is open
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'unset';
		}

		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [isOpen]);

	if (!isOpen) return null;

	const sizeClasses = {
		sm: 'max-w-md',
		md: 'max-w-lg',
		lg: 'max-w-2xl',
		xl: 'max-w-4xl',
		full: 'max-w-7xl',
	};

	return (
		<div className="fixed inset-0 z-[1050] flex items-center justify-center p-4">
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-black/50 backdrop-blur-sm"
				onClick={onClose}
				aria-hidden="true"
			/>

			{/* Modal */}
			<div
				className={`
					relative w-full ${sizeClasses[size]}
					bg-white rounded-xl shadow-xl
					transform transition-all
					max-h-[90vh] flex flex-col
				`}
				role="dialog"
				aria-modal="true"
				aria-labelledby={title ? 'modal-title' : undefined}
			>
				{/* Header */}
				{(title || showCloseButton) && (
					<div className="flex items-center justify-between p-6 border-b border-neutral-200">
						{title && (
							<h2 id="modal-title" className="text-xl font-semibold text-neutral-900">
								{title}
							</h2>
						)}
						
						{showCloseButton && (
							<button
								type="button"
								onClick={onClose}
								className="ml-auto text-neutral-400 hover:text-neutral-600 transition-colors"
								aria-label="Close modal"
							>
								<svg
									className="w-6 h-6"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M6 18L18 6M6 6l12 12"
									/>
								</svg>
							</button>
						)}
					</div>
				)}

				{/* Content */}
				<div className="flex-1 overflow-y-auto p-6">{children}</div>
			</div>
		</div>
	);
}
