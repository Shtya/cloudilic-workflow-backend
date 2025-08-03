export class CreateWorkflowDto {
  name: string;
  description?: string;
  nodes?: Array<{
    type: string;
    position: { x: number; y: number };
    data: Record<string, any>;
  }>;
  edges?: Array<{
    source: string;
    target: string;
    sourceHandle?: string;
    targetHandle?: string;
    markerEnd?: { type: string };
  }>;
}


export class UpdateWorkflowDto {
  name?: string;
  description?: string;
  isLooping?: boolean;
  nodes?: Array<{
    id?: string;
    type: string;
    position: { x: number; y: number };
    data: Record<string, any>;
  }>;
  edges?: Array<{
    id?: string;
    source: string;
    target: string;
    sourceHandle?: string;
    targetHandle?: string;
    markerEnd?: { type: string };
  }>;
}