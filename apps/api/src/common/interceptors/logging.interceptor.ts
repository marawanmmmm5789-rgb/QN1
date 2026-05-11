import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const handler = context.getHandler();
    const controller = context.getClass();

    const now = Date.now();
    const method = request.method;
    const url = request.url;

    console.log(`[REQUEST] ${method} ${url}`);
    console.log(`[HANDLER] ${controller.name}.${handler.name}`);

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - now;
        console.log(`[RESPONSE] ${method} ${url} - ${response.statusCode} - ${duration}ms`);
      }),
    );
  }
}
