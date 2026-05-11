import { cn } from '../utils/cn';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto max-w-none px-12 lg:px-16', className)}>
      {children}
    </div>
  );
}
