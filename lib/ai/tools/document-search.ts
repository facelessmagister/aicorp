import { tool } from 'ai';
import { z } from 'zod';
import type { Session } from 'next-auth';
import { searchDocumentsByUser } from '@/lib/db/queries';

interface SearchDocumentsProps {
  session: Session;
}

const KindEnum = z.enum(['text', 'code', 'image', 'sheet']);

export const searchDocuments = ({ session }: SearchDocumentsProps) =>
  tool({
    description:
      'Search the user\'s documents by title substring, kind, and created date range. Supports cursor-based pagination.',
    inputSchema: z.object({
      title: z.string().trim().min(1).optional().describe('Case-insensitive substring to match in the document title'),
      content: z
        .string()
        .trim()
        .min(1)
        .optional()
        .describe('Case-insensitive substring to match in the document content'),
      kind: KindEnum.optional().describe('Filter by document type'),
      createdAfter: z
        .string()
        .datetime()
        .optional()
        .describe('ISO timestamp; return documents created at or after this time'),
      createdBefore: z
        .string()
        .datetime()
        .optional()
        .describe('ISO timestamp; return documents created before this time'),
      limit: z
        .number()
        .int()
        .min(1)
        .max(100)
        .default(20)
        .describe('Maximum number of items to return'),
      startingAfter: z
        .string()
        .uuid()
        .optional()
        .describe('Pagination cursor: return items created after this document id'),
      endingBefore: z
        .string()
        .uuid()
        .optional()
        .describe('Pagination cursor: return items created before this document id'),
    }),
    execute: async ({
      title,
      content,
      kind,
      createdAfter,
      createdBefore,
      limit,
      startingAfter,
      endingBefore,
    }) => {
      if (!session?.user?.id) {
        return { error: 'Unauthorized: missing user session' };
      }

      const result = await searchDocumentsByUser({
        userId: session.user.id,
        title: title ?? null,
        content: content ?? null,
        kind: (kind as any) ?? null,
        createdAfter: createdAfter ? new Date(createdAfter) : null,
        createdBefore: createdBefore ? new Date(createdBefore) : null,
        limit,
        startingAfter: startingAfter ?? null,
        endingBefore: endingBefore ?? null,
      });

      const documents = result.documents.map((d) => ({
        id: d.id,
        title: d.title,
        kind: d.kind,
        createdAt: d.createdAt,
      }));

      return {
        documents,
        hasMore: result.hasMore,
      };
    },
  });
