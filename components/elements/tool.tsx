'use client';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import type { ToolUIPart } from 'ai';
import {
  CheckCircleIcon,
  ChevronDownIcon,
  CircleIcon,
  ClockIcon,
  WrenchIcon,
  XCircleIcon,
} from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { CodeBlock } from './code-block';

export type ToolProps = ComponentProps<typeof Collapsible>;

export const Tool = ({ className, ...props }: ToolProps) => (
  <Collapsible
    className={cn(
      'not-prose mb-4 w-full rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md',
      className
    )}
    {...props}
  />
);

export type ToolHeaderProps = {
  type: ToolUIPart['type'];
  state: ToolUIPart['state'];
  className?: string;
};

const getStatusBadge = (status: ToolUIPart['state']) => {
  const labels = {
    'input-streaming': 'Pending',
    'input-available': 'Running',
    'output-available': 'Completed',
    'output-error': 'Error',
  } as const;

  const icons = {
    'input-streaming': <CircleIcon className="size-3 text-gray-400" />,
    'input-available': <ClockIcon className="size-3 animate-pulse text-blue-500" />,
    'output-available': <CheckCircleIcon className="size-3 text-green-500" />,
    'output-error': <XCircleIcon className="size-3 text-red-500" />,
  } as const;

  const variants = {
    'input-streaming': 'bg-gray-100 text-gray-700 border-gray-200',
    'input-available': 'bg-blue-50 text-blue-700 border-blue-200',
    'output-available': 'bg-green-50 text-green-700 border-green-200',
    'output-error': 'bg-red-50 text-red-700 border-red-200',
  } as const;

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium text-xs',
        variants[status]
      )}
    >
      {icons[status]}
      <span>{labels[status]}</span>
    </div>
  );
};

export const ToolHeader = ({
  className,
  type,
  state,
  ...props
}: ToolHeaderProps) => (
  <CollapsibleTrigger
    className={cn(
      'flex w-full min-w-0 items-center justify-between gap-3 p-4 transition-colors hover:bg-gray-50',
      className,
    )}
    {...props}
  >
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <div className="flex size-8 items-center justify-center rounded-lg bg-blue-50">
        <WrenchIcon className="size-4 text-blue-600" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-gray-900 text-sm">{type}</span>
        <span className="block text-gray-500 text-xs">Tool execution</span>
      </div>
    </div>
    <div className="flex shrink-0 items-center gap-3">
      {getStatusBadge(state)}
      <ChevronDownIcon className="size-4 text-gray-400 transition-transform duration-200 group-data-[state=open]:rotate-180" />
    </div>
  </CollapsibleTrigger>
);

export type ToolContentProps = ComponentProps<typeof CollapsibleContent>;

export const ToolContent = ({ className, ...props }: ToolContentProps) => (
  <CollapsibleContent
    className={cn(
      'data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-popover-foreground outline-hidden data-[state=closed]:animate-out data-[state=open]:animate-in',
      className,
    )}
    {...props}
  />
);

export type ToolInputProps = ComponentProps<'div'> & {
  input: ToolUIPart['input'];
};

export const ToolInput = ({ className, input, ...props }: ToolInputProps) => (
  <div className={cn('space-y-3 overflow-hidden border-t bg-gray-50 p-4', className)} {...props}>
    <h4 className="font-medium text-gray-700 text-xs uppercase tracking-wide">
      Parameters
    </h4>
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <CodeBlock code={JSON.stringify(input, null, 2)} language="json" />
    </div>
  </div>
);

export type ToolOutputProps = ComponentProps<'div'> & {
  output: ReactNode;
  errorText: ToolUIPart['errorText'];
};

export const ToolOutput = ({
  className,
  output,
  errorText,
  ...props
}: ToolOutputProps) => {
  if (!(output || errorText)) {
    return null;
  }

  return (
    <div className={cn('space-y-3 border-t bg-gray-50 p-4', className)} {...props}>
      <h4 className="font-medium text-gray-700 text-xs uppercase tracking-wide">
        {errorText ? 'Error' : 'Result'}
      </h4>
      <div
        className={cn(
          'overflow-x-auto rounded-lg border p-3 text-sm [&_table]:w-full',
          errorText
            ? 'border-red-200 bg-red-50 text-red-800'
            : 'border-gray-200 bg-white text-gray-900',
        )}
      >
        {errorText && <div className="font-medium">{errorText}</div>}
        {output && <div>{output}</div>}
      </div>
    </div>
  );
};
