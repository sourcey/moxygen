#!/usr/bin/env node
import { Command } from 'commander';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from './index.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));

const program = new Command();

program
  .name('moxygen')
  .version(pkg.version)
  .description('Doxygen XML to Markdown converter')
  .argument('<directory>', 'Doxygen XML directory')
  .option('-o, --output <file>', 'output file, must contain "%s" when using groups or classes')
  .option('-g, --groups', 'output doxygen groups into separate files', false)
  .option('-c, --classes', 'output doxygen classes into separate files', false)
  .option('-p, --pages', 'output doxygen pages into separate files', false)
  .option('-n, --noindex', 'disable generation of the index', false)
  .option('-a, --anchors', 'add anchors to internal links', false)
  .option('-H, --html-anchors', 'add HTML anchors to internal links', false)
  .option('-l, --language <lang>', 'programming language', 'cpp')
  .option('-F, --flavour <name>', 'markdown dialect for admonitions: pandoc or github', 'pandoc')
  .option('--flavor <name>', 'alias for --flavour')
  .option('-t, --templates <dir>', 'custom templates directory')
  .option('-s, --source-root <dir>', 'source root used to resolve file-level group membership')
  .option('-f, --frontmatter', 'prepend YAML frontmatter to output files', false)
  .option('--link-prefix <prefix>', 'prefix generated cross-page links with a URL or path')
  .option('--link-suffix <suffix>', 'replace generated cross-page link file extensions')
  .option('-L, --logfile [file]', 'output log messages to file (default: "moxygen.log")')
  .option('-I, --inline-groups', 'inline group members into the parent compound instead of generating separate files', false)
  .option('-q, --quiet', 'quiet mode', false)
  .option('-Z, --max-heading-level <level>', 'set the maximum level for headings', Number, 6)
  .action(async (directory: string, opts: Record<string, unknown>) => {
    try {
      await run({
        directory,
        output: opts.output as string | undefined,
        groups: opts.groups as boolean,
        classes: opts.classes as boolean,
        pages: opts.pages as boolean,
        noindex: opts.noindex as boolean,
        anchors: opts.anchors as boolean,
        htmlAnchors: opts.htmlAnchors as boolean,
        language: opts.language as string,
        flavour: (opts.flavor ?? opts.flavour) as string,
        templates: opts.templates as string | undefined,
        sourceRoot: opts.sourceRoot as string | undefined,
        frontmatter: opts.frontmatter as boolean,
        linkPrefix: opts.linkPrefix as string | undefined,
        linkSuffix: opts.linkSuffix as string | undefined,
        logfile: opts.logfile as string | boolean | undefined,
        quiet: opts.quiet as boolean,
        inlineGroups: opts.inlineGroups as boolean,
        maxHeadingLevel: opts.maxHeadingLevel as number,
      });
    } catch (err) {
      console.error(err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

program.parse();
