import React, { useRef, useEffect, useState } from 'react';
import { useNLP } from '../hooks/useNLP';
import MarginNote from './MarginNote';

const ParagraphWithNLP = ({ text, index, fontSize }) => {
    const { analysis, elementRef } = useNLP(text, index);

    return (
        <div className="relative group mb-6" ref={elementRef}>
            <p
                data-paragraph-index={index}
                className="transition-colors duration-300"
                style={{
                    fontSize: `${fontSize}px`,
                    lineHeight: '1.8',
                    marginBottom: '0', // Handled by wrapper
                }}
            >
                {text}
            </p>
            <MarginNote analysis={analysis} index={index} />
        </div>
    );
};

export default ParagraphWithNLP;
