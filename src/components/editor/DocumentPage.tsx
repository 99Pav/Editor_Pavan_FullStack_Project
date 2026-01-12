import { ReactNode } from 'react';

interface DocumentPageProps {
  children: ReactNode;
  pageNumber: number;
  isLastPage?: boolean;
}

export const DocumentPage = ({ children, pageNumber, isLastPage }: DocumentPageProps) => {
  return (
    <div className="document-page mb-8 last:mb-0" data-page={pageNumber}>
      <div className="min-h-full">{children}</div>
      <div className="page-number">{pageNumber}</div>
    </div>
  );
};
