import React, { useImperativeHandle, forwardRef, memo } from 'react';
import ParagraphWithNLP from '../features/nlp/components/ParagraphWithNLP';

const ReadingContent = memo(forwardRef(({
    content,
    fontSize,
    readingWidth,
    theme,
    themeStyle,
}, ref) => {
    const contentRef = React.useRef(null);

    // Expose method to update highlight without causing re-render
    useImperativeHandle(ref, () => ({
        updateHighlight: (paragraphIndex) => {
            if (!contentRef.current) return;

            const allParagraphs = contentRef.current.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li');

            // Remove all focused attributes
            allParagraphs.forEach(p => p.removeAttribute('data-gaze-focused'));

            // Add to focused paragraph
            if (paragraphIndex !== null && allParagraphs[paragraphIndex]) {
                allParagraphs[paragraphIndex].setAttribute('data-gaze-focused', 'true');
            }
        },
        getContentRef: () => contentRef.current
    }));

    return (
        <div
            ref={contentRef}
            className="prose prose-lg max-w-none font-serif leading-relaxed relative"
            style={{
                fontSize: `${fontSize}px`,
                lineHeight: '1.8',
                color: 'inherit',
                '--tw-prose-body': 'inherit',
                '--tw-prose-headings': 'inherit',
                '--tw-prose-bold': 'inherit',
                '--tw-prose-links': 'var(--accent)',
            }}
        >
            {Array.isArray(content) ? (
                content.map((paragraph, index) => (
                    <ParagraphWithNLP
                        key={index}
                        text={paragraph}
                        index={index}
                        fontSize={fontSize}
                    />
                ))
            ) : content.trim().startsWith('<') ? (
                <div dangerouslySetInnerHTML={{ __html: content }} />
            ) : (
                <div style={{ whiteSpace: 'pre-wrap' }}>{content}</div>
            )}
        </div>
    );
}), (prevProps, nextProps) => {
    // Only re-render if content or visual props change
    return (
        prevProps.content === nextProps.content &&
        prevProps.fontSize === nextProps.fontSize &&
        prevProps.readingWidth === nextProps.readingWidth &&
        prevProps.theme === nextProps.theme
    );
});

ReadingContent.displayName = 'ReadingContent';

export default ReadingContent;
