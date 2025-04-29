import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";
import matter from "gray-matter";
import fs from "fs";
import path from "path";
import { visit } from "unist-util-visit";
import {
  Paragraph,
  Image,
  Root,
  Blockquote,
  FootnoteDefinition,
  ListItem,
} from "mdast";

const blocksDirectory = path.join(process.cwd(), "src/content/blocks");

// Custom plugin to unwrap images from p tags
function unwrapImages() {
  return (tree: Root) => {
    visit(
      tree,
      "paragraph",
      (
        node: Paragraph,
        index: number | undefined,
        parent: Root | Blockquote | FootnoteDefinition | ListItem | undefined
      ) => {
        if (
          index !== undefined &&
          parent &&
          node.children.length === 1 &&
          node.children[0].type === "image"
        ) {
          parent.children[index] = node.children[0] as Image;
        }
      }
    );
  };
}

// interface BlockData {
//   title?: string;
//   date?: string;
//   [key: string]: unknown;
// }

interface Block {
  slug: string;
  contentHtml: string;
  title?: string;
  date?: string;
  [key: string]: unknown;
}

export async function getBlogPostBySlug(slug: string): Promise<Block> {
  const fullPath = path.join(blocksDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  // Use gray-matter to parse the post metadata section
  const { data, content } = matter(fileContents);

  // Use remark to convert markdown into HTML string
  const processedContent = await remark()
    .use(unwrapImages)
    .use(gfm)
    .use(html)
    .process(content);
  const contentHtml = processedContent.toString();

  return {
    slug,
    contentHtml,
    ...data,
  };
}

export function getAllBlogPosts() {
  const fileNames = fs.readdirSync(blocksDirectory);
  const blocks = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    return {
      slug,
    };
  });

  return blocks;
}
