import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => (
      <h1 className="font-mono text-3xl sm:text-4xl font-bold text-white mt-12 mb-4" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 className="font-mono text-2xl font-bold text-white mt-10 mb-3" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="font-mono text-xl font-semibold text-white mt-8 mb-2" {...props}>
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="text-gray-400 text-sm leading-relaxed mb-4" {...props}>
        {children}
      </p>
    ),
    a: ({ children, href, ...props }) => (
      <a
        className="text-orange-400 underline underline-offset-2 hover:text-orange-300 transition-colors"
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    ),
    ul: ({ children, ...props }) => (
      <ul className="list-disc list-inside text-gray-400 text-sm space-y-1 mb-4" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="list-decimal list-inside text-gray-400 text-sm space-y-1 mb-4" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
    code: ({ children, ...props }) => (
      <code className="bg-black/50 text-orange-300 px-1.5 py-0.5 rounded text-xs font-mono" {...props}>
        {children}
      </code>
    ),
    pre: ({ children, ...props }) => (
      <pre className="bg-black/60 border border-orange-500/10 rounded-xl p-4 overflow-x-auto mb-6 text-sm font-mono" {...props}>
        {children}
      </pre>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote className="border-l-2 border-orange-400/40 pl-4 italic text-gray-500 my-6 text-sm" {...props}>
        {children}
      </blockquote>
    ),
    ...components,
  };
}