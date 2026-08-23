import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export type SessionUser = { id: string; handle: string };

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): SessionUser => {
    const request = context.switchToHttp().getRequest<{ user: SessionUser }>();
    return request.user;
  },
);
