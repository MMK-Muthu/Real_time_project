import { type HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className = '', hover, children, ...props }: CardProps) {
  return (
    <div
      className={`glass rounded-2xl p-5 transition-transform duration-300 ${hover ? 'hover:-translate-y-0.5' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
