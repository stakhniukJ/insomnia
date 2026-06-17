import { useQueries, useQuery, type UseQueryResult } from '@tanstack/react-query';
import type { Workspace } from 'insomnia-data';
import { services } from 'insomnia-data';
import { useCallback } from 'react';

export const workspaceKeys = {
  all: ['workspaces'] as const,
  // all workspace details under a project
  details: (projectId: string) => [...workspaceKeys.all, 'details', projectId] as const,
  // a single workspace detail, scoped under its parent project
  detail: (projectId: string, workspaceId: string) => [...workspaceKeys.details(projectId), workspaceId] as const,
};

export const getWorkspacesByProjectId = (projectId: string): Promise<Workspace[]> =>
  services.workspace.findByParentId(projectId);

export const getWorkspaceById = async (workspaceId: string): Promise<Workspace | undefined> =>
  await services.workspace.getById(workspaceId);

// All workspace details under a project.
export const useWorkspaces = (projectId: string): UseQueryResult<Workspace[]> =>
  useQuery({
    queryKey: workspaceKeys.details(projectId),
    queryFn: () => getWorkspacesByProjectId(projectId),
  });
export const useWorkspace = (projectId: string, workspaceId: string): UseQueryResult<Workspace | undefined> =>
  useQuery({
    queryKey: workspaceKeys.detail(projectId, workspaceId),
    queryFn: () => getWorkspaceById(workspaceId),
  });
export const useWorkspacesByProjectIds = (projectIds: string[]) =>
  useQueries({
    queries: projectIds.map(projectId => ({
      queryKey: workspaceKeys.details(projectId),
      queryFn: async () => await getWorkspacesByProjectId(projectId),
    })),
    combine: useCallback(
      (results: UseQueryResult<Workspace[]>[]) => {
        const map = new Map<string, Workspace[]>();
        projectIds.forEach((projectId, index) => map.set(projectId, results[index]?.data ?? []));
        return map;
      },
      [projectIds],
    ),
  });
