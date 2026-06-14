import { Component, ChangeDetectorRef } from '@angular/core';
import * as Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-javascript';
import { CodeBlock } from '../../models/code-block.model';

@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.css']
})
export class DynamicFormComponent {
  copiedIndex: number | null = null;

  codeBlocks: CodeBlock[] = [
    {
      step: 1,
      title: 'HTML Example',
      codeType: 'html',
      code: '<div class="container">\n  <h1>Hello World</h1>\n  <p>Welcome to Angular</p>\n</div>',
      note: 'This creates a basic HTML container with a heading and paragraph.'
    },
    {
      step: 2,
      title: 'CSS Example',
      codeType: 'css',
      code: '.container {\n  padding: 20px;\n  background: #1e1e2e;\n  border-radius: 12px;\n}',
      note: 'Style the container with padding, dark background, and rounded corners.'
    },
    {
      step: 3,
      title: 'TypeScript Example',
      codeType: 'typescript',
      code: 'export class AppComponent {\n  title = \'practicalCode\';\n\n  greet(name: string): string {\n    return `Hello, ${name}!`;\n  }\n}',
      note: 'A simple TypeScript class with a typed method.'
    }
  ];

  constructor(private cdr: ChangeDetectorRef) { }

  getHighlightedCode(block: CodeBlock): string {
    const grammarMap: Record<string, string> = {
      html: 'markup',
      css: 'css',
      typescript: 'typescript',
      javascript: 'javascript'
    };
    const grammarKey = grammarMap[block.codeType] || 'markup';
    const grammar = Prism.languages[grammarKey];

    if (grammar) {
      return Prism.highlight(block.code, grammar, grammarKey);
    }
    return block.code;
  }

  getCodeIcon(codeType: string): string {
    const iconMap: Record<string, string> = {
      html: 'bi-filetype-html',
      css: 'bi-filetype-css',
      typescript: 'bi-filetype-tsx',
      javascript: 'bi-filetype-js'
    };
    return iconMap[codeType] || 'bi-file-code';
  }

  copyCode(code: string, index: number) {
    navigator.clipboard.writeText(code).then(() => {
      this.copiedIndex = index;
      this.cdr.detectChanges();

      setTimeout(() => {
        this.copiedIndex = null;
        this.cdr.detectChanges();
      }, 2000);
    });
  }
}