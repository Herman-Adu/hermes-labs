/** Renders a safe HTML string as React nodes via dangerouslySetInnerHTML */
export function HtmlContent({ html, className = "" }: { html: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}