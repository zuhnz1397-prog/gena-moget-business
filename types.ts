export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export interface SectionProps {
  id?: string;
  className?: string;
  onCtaClick?: () => void;
}
