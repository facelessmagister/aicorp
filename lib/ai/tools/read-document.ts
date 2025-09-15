import { tool } from 'ai';
import { z } from 'zod';
import { readFile } from 'fs/promises';
import path from 'path';

export const readDocument = tool({
  description: 'Read the contents of a document file within the project directory. Use this to access and view file contents for analysis, processing, or information retrieval.',
  inputSchema: z.object({
    filePath: z.string().describe('Relative path to the document file from the project root (e.g., "docs/README.md", "src/components/Button.tsx")'),
    encoding: z.string().default('utf-8').optional().describe('File encoding (default: utf-8)')
  }),
  execute: async ({ filePath, encoding = 'utf-8' }) => {
    try {
      // Resolve the path relative to project root
      const projectRoot = process.cwd();
      const resolvedPath = path.resolve(projectRoot, filePath);
      
      // Security check to prevent directory traversal
      if (!resolvedPath.startsWith(projectRoot)) {
        return {
          success: false,
          error: 'Access denied: Path must be within the project directory',
          filePath: filePath
        };
      }

      // Read the file content
      const content = await readFile(resolvedPath, { encoding: encoding as BufferEncoding });
      
      return {
        success: true,
        content,
        filePath: resolvedPath,
        relativePath: filePath,
        size: Buffer.byteLength(content, encoding as BufferEncoding),
        encoding
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to read document',
        filePath: filePath
      };
    }
  }
});
