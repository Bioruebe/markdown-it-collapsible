import type MarkdownItConstructor from "markdown-it";
import type { Renderer, StateBlock, Token } from "markdown-it";

// Derived from the default export to support both markdown-it 15's own types and @types/markdown-it 14,
// which have no common way to import the instance type
type MarkdownIt = InstanceType<typeof MarkdownItConstructor>;
type MarkdownItOptions = MarkdownIt["options"];



function renderPlugin(tokens: Token[], idx: number, options: MarkdownItOptions, env: any, self: Renderer) {
	return self.renderToken(tokens, idx, options);
}

function plugin(state: StateBlock, startLine: number, endLine: number, silent: boolean) {
	return false;
}

export default function myPlugin(md: MarkdownIt) {
	md.block.ruler.after("list", "my_plugin", plugin);
	md.renderer.rules.plugin_open = renderPlugin;
};