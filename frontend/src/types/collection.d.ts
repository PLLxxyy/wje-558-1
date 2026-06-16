export interface Collection {
  id: string;
  name: string;
  description: string;
  promptIds: string[];
  isPublic: boolean;
  coverImage: string;
  createdAt: string;
  updatedAt: string;
}

export interface OperationLog {
  id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  entity: string;
  entityId: string;
  timestamp: string;
  snapshot: unknown;
}
