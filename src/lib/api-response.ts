export type ApiResponse<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: string;
    };

export function apiSuccess<T>(data: T, init?: ResponseInit) {
  return Response.json({ success: true, data } satisfies ApiResponse<T>, init);
}

export function apiError(error: string, status = 400) {
  return Response.json({ success: false, error } satisfies ApiResponse<never>, { status });
}
