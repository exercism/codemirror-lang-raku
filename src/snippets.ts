import {Completion, snippetCompletion as snip} from "@codemirror/autocomplete"

/// Snippets for the common constructs of Raku. Each one is offered
/// where a keyword can be typed, next to the keyword it starts with.
export const snippets: readonly Completion[] = [
  snip("sub ${name}(${params}) {\n\t${}\n}", {label: "sub", detail: "definition", type: "keyword"}),
  snip("multi sub ${name}(${params}) {\n\t${}\n}", {label: "multi", detail: "multi sub", type: "keyword"}),
  snip("method ${name}(${params}) {\n\t${}\n}", {label: "method", detail: "definition", type: "keyword"}),
  snip("class ${Name} {\n\t${}\n}", {label: "class", detail: "definition", type: "keyword"}),
  snip("role ${Name} {\n\t${}\n}", {label: "role", detail: "definition", type: "keyword"}),
  snip("grammar ${Name} {\n\ttoken TOP { ${} }\n}", {label: "grammar", detail: "definition", type: "keyword"}),
  snip("token ${name} { ${} }", {label: "token", detail: "definition", type: "keyword"}),
  snip("enum ${Name} <${a b c}>;", {label: "enum", detail: "definition", type: "keyword"}),
  snip("subset ${Name} of ${Int} where ${* > 0};", {label: "subset", detail: "definition", type: "keyword"}),
  snip("unit module ${Name};", {label: "unit", detail: "module", type: "keyword"}),
  snip("has ${$.name};", {label: "has", detail: "attribute", type: "keyword"}),
  snip("if ${condition} {\n\t${}\n}", {label: "if", detail: "block", type: "keyword"}),
  snip("if ${condition} {\n\t${}\n} else {\n\t\n}", {label: "if", detail: "/ else block", type: "keyword"}),
  snip("unless ${condition} {\n\t${}\n}", {label: "unless", detail: "block", type: "keyword"}),
  snip("with ${value} -> ${$x} {\n\t${}\n}", {label: "with", detail: "block", type: "keyword"}),
  snip("for ${@list} -> ${$x} {\n\t${}\n}", {label: "for", detail: "loop", type: "keyword"}),
  snip("while ${condition} {\n\t${}\n}", {label: "while", detail: "loop", type: "keyword"}),
  snip("loop (my ${$i} = 0; ${$i} < ${n}; ${$i}++) {\n\t${}\n}", {label: "loop", detail: "C-style loop", type: "keyword"}),
  snip("given ${value} {\n\twhen ${match} { ${} }\n\tdefault { }\n}", {label: "given", detail: "/ when block", type: "keyword"}),
  snip("when ${match} { ${} }", {label: "when", detail: "block", type: "keyword"}),
  snip("try {\n\t${}\n\tCATCH {\n\t\tdefault { }\n\t}\n}", {label: "try", detail: "/ CATCH block", type: "keyword"})
]
