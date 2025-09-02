
"use client";

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useToast } from "@/hooks/use-toast";

interface CodeEditorProps {
    value: string;
    onChange: (value: string) => void;
    language: 'python' | 'cpp' | 'java';
}


const customStyle = {
    ...vscDarkPlus,
    'pre[class*="language-"]': {
        ...vscDarkPlus['pre[class*="language-"]'],
        backgroundColor: 'hsl(var(--card))',
        color: '#d4d4d4',
        textShadow: 'none',
        fontFamily: 'var(--font-code)',
        fontSize: '14px',
        lineHeight: '1.5',
        padding: '1rem', // 16px or p-4
    },
    'code[class*="language-"]': {
        ...vscDarkPlus['code[class*="language-"]'],
        backgroundColor: 'transparent',
        color: '#d4d4d4',
        textShadow: 'none',
        fontFamily: 'var(--font-code)',
        fontSize: '14px',
        lineHeight: '1.5',
    },
    '.token.keyword': {
        color: '#569cd6',
    },
    '.token.function': {
        color: '#dcdcaa',
    },
    '.token.string': {
        color: '#ce9178',
    },
    '.token.number': {
        color: '#b5cea8',
    },
    '.token.comment': {
        color: '#6a9955',
        fontStyle: 'italic',
    },
    '.token.operator': {
        color: '#d4d4d4',
    },
    '.token.punctuation': {
        color: '#d4d4d4',
    },
     '.token.className': {
        color: '#4ec9b0'
    }
};

export default function CodeEditor({ value, onChange, language }: CodeEditorProps) {
    const { toast } = useToast();

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        toast({
            variant: "destructive",
            title: "Action Disabled",
            description: "Pasting code is not allowed during the contest."
        })
    };

    return (
        <div className="relative h-full w-full font-code text-sm" style={{ lineHeight: '1.5', fontSize: '14px' }}>
            <SyntaxHighlighter
                language={language}
                style={customStyle}
                showLineNumbers
                wrapLines
                customStyle={{
                    width: '100%',
                    height: '100%',
                    margin: 0,
                    border: 'none',
                    borderRadius: 0,
                    fontFamily: "var(--font-code)",
                    fontSize: '14px',
                    lineHeight: '1.5'
                }}
                 codeTagProps={{
                    style: {
                      fontFamily: 'inherit',
                      fontSize: 'inherit',
                      lineHeight: 'inherit'
                    },
                  }}
            >
                {value}
            </SyntaxHighlighter>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onPaste={handlePaste}
                spellCheck="false"
                className="absolute top-0 left-0 h-full w-full box-border resize-none border-0 bg-transparent p-4 pl-[4.5rem] font-inherit text-transparent caret-white outline-none"
                style={{
                     fontFamily: "var(--font-code)",
                     fontSize: '14px',
                     lineHeight: '1.5'
                }}
            />
        </div>
    );
};
