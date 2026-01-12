import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import { useState, useCallback, useEffect, useRef } from 'react';
import { Toolbar } from './Toolbar';
import { Header } from './Header';

// US Letter dimensions at 96 DPI
const PAGE_WIDTH = 816; // 8.5 inches * 96
const PAGE_HEIGHT = 1056; // 11 inches * 96
const PAGE_MARGIN = 96; // 1 inch margins
const CONTENT_HEIGHT = PAGE_HEIGHT - PAGE_MARGIN * 2; // 864px usable content area
const PAGE_GAP = 48; // Visual gap between pages

const initialContent = `
<h1>USCIS Cover Letter</h1>
<p><strong>Date:</strong> January 8, 2026</p>
<p><strong>To:</strong> U.S. Citizenship and Immigration Services</p>
<p><strong>Re:</strong> Form I-140, Immigrant Petition for Alien Worker</p>

<h2>Introduction</h2>
<p>This cover letter accompanies the submission of Form I-140 for the above-referenced beneficiary. The petitioner respectfully requests that USCIS approve this petition based on the evidence and documentation provided herein.</p>

<h2>Overview of the Petition</h2>
<p>The beneficiary is being sponsored for a position as <strong>Senior Software Engineer</strong> at the petitioning organization. This petition is filed under the EB-2 category for members of professions holding advanced degrees.</p>

<h3>Beneficiary Qualifications</h3>
<ul>
  <li><strong>Education:</strong> Master's Degree in Computer Science from Stanford University</li>
  <li><strong>Experience:</strong> 8+ years of progressive experience in software development</li>
  <li><strong>Specialization:</strong> Distributed systems and cloud architecture</li>
  <li><strong>Publications:</strong> 12 peer-reviewed papers in leading journals</li>
</ul>

<h2>Supporting Documentation</h2>
<p>The following documents are enclosed to support this petition:</p>
<ol>
  <li>Form I-140, Immigrant Petition for Alien Worker</li>
  <li>Filing fee payment</li>
  <li>Labor Certification (PERM) approval notice</li>
  <li>Evidence of the beneficiary's qualifications</li>
  <li>Evidence of the petitioner's ability to pay the proffered wage</li>
  <li>Job offer letter and employment verification</li>
</ol>

<h2>Labor Certification</h2>
<p>The Department of Labor approved the labor certification application on December 15, 2025. A copy of the certified ETA Form 9089 is enclosed as evidence.</p>

<blockquote>
  <p>"The labor certification process ensures that hiring a foreign worker will not adversely affect the wages and working conditions of similarly employed U.S. workers."</p>
</blockquote>

<h2>Ability to Pay</h2>
<p>The petitioner demonstrates the continuing ability to pay the proffered wage through the following evidence:</p>
<ul>
  <li>Annual reports for the past three fiscal years</li>
  <li>Federal tax returns (Form 1120)</li>
  <li>Audited financial statements</li>
  <li>Bank statements showing current cash reserves</li>
</ul>

<h2>Conclusion</h2>
<p>Based on the foregoing evidence and documentation, the petitioner respectfully requests that USCIS approve this I-140 petition. The beneficiary meets all statutory and regulatory requirements for the requested classification.</p>

<p>Should USCIS require any additional information or documentation, please do not hesitate to contact the undersigned.</p>

<p>Respectfully submitted,</p>
<p><br/></p>
<p><strong>Immigration Attorney</strong><br/>
Law Offices of Sample & Associates<br/>
123 Legal Street, Suite 400<br/>
San Francisco, CA 94102<br/>
Tel: (415) 555-0100</p>
`;

export const PaginatedEditor = () => {
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [documentTitle, setDocumentTitle] = useState('USCIS Cover Letter - I-140 Petition');
  const contentRef = useRef<HTMLDivElement>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Placeholder.configure({
        placeholder: 'Start typing your document...',
      }),
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'tiptap-editor focus:outline-none',
      },
    },
    onUpdate: () => {
      requestAnimationFrame(calculatePages);
    },
  });

  const calculatePages = useCallback(() => {
    if (!contentRef.current) return;

    const contentHeight = contentRef.current.scrollHeight;
    const pages = Math.max(1, Math.ceil(contentHeight / CONTENT_HEIGHT));
    setTotalPages(pages);
  }, []);

  const handleScroll = useCallback(() => {
    if (!editorContainerRef.current) return;

    const scrollTop = editorContainerRef.current.scrollTop;
    // Account for page gaps in scroll calculation
    const effectivePageHeight = CONTENT_HEIGHT + PAGE_GAP;
    const page = Math.floor(scrollTop / effectivePageHeight) + 1;
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
  }, [totalPages]);

  useEffect(() => {
    const timer = setTimeout(calculatePages, 100);
    window.addEventListener('resize', calculatePages);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculatePages);
    };
  }, [calculatePages]);

  useEffect(() => {
    const container = editorContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    window.print();
  };

  // Calculate total document height including page gaps
  const totalDocumentHeight = totalPages * CONTENT_HEIGHT + (totalPages - 1) * PAGE_GAP;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header 
        documentTitle={documentTitle}
        onTitleChange={setDocumentTitle}
        onExport={handleExport}
      />
      <Toolbar
        editor={editor}
        onPrint={handlePrint}
        currentPage={currentPage}
        totalPages={totalPages}
      />
      
      <div
        ref={editorContainerRef}
        className="flex-1 overflow-auto py-8"
        style={{ backgroundColor: 'hsl(var(--editor-bg))' }}
      >
        <div className="flex flex-col items-center">
          {/* Document container with visual pages */}
          <div 
            className="relative"
            style={{ 
              width: `${PAGE_WIDTH}px`,
            }}
          >
            {/* Render page backgrounds */}
            {Array.from({ length: totalPages }).map((_, i) => (
              <div
                key={`page-bg-${i}`}
                className="absolute bg-card"
                style={{
                  top: `${i * (CONTENT_HEIGHT + PAGE_GAP)}px`,
                  left: 0,
                  width: `${PAGE_WIDTH}px`,
                  height: `${CONTENT_HEIGHT + PAGE_MARGIN * 2}px`,
                  boxShadow: '0 1px 3px hsl(var(--page-shadow) / 0.1), 0 4px 6px hsl(var(--page-shadow) / 0.1), 0 10px 20px hsl(var(--page-shadow) / 0.15)',
                  borderRadius: '2px',
                }}
              >
                {/* Page number */}
                <div 
                  className="absolute left-1/2 -translate-x-1/2 text-sm text-muted-foreground"
                  style={{ bottom: `${PAGE_MARGIN / 3}px` }}
                >
                  {i + 1}
                </div>
              </div>
            ))}
            
            {/* Content area with page breaks visualized through padding */}
            <div
              ref={contentRef}
              className="relative"
              style={{
                padding: `${PAGE_MARGIN}px`,
                minHeight: `${totalDocumentHeight}px`,
              }}
            >
              {/* Insert page break spacers */}
              <style>
                {`
                  .paginated-content .ProseMirror {
                    position: relative;
                  }
                `}
              </style>
              <div className="paginated-content">
                <EditorContent editor={editor} />
              </div>
              
              {/* Page break indicators */}
              {Array.from({ length: totalPages - 1 }).map((_, i) => (
                <div
                  key={`break-${i}`}
                  className="absolute left-0 right-0 pointer-events-none"
                  style={{
                    top: `${(i + 1) * CONTENT_HEIGHT + PAGE_MARGIN}px`,
                    height: `${PAGE_GAP}px`,
                  }}
                >
                  <div 
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: 'hsl(var(--editor-bg))' }}
                  >
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="h-px w-16 bg-border" />
                      <span className="font-medium">Page Break</span>
                      <div className="h-px w-16 bg-border" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
