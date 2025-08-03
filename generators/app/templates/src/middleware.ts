import { NextRequest, NextResponse } from 'next/server';
import { AuthorizationRole } from './constants/AuthorizationRole';
import { AUTHZ_HEADER_KEY } from './constants/AppConstants';
import { Logging } from './util/logging';

const LOGGER = Logging.getLogger('middleware');

export const config = {
  matcher: ['/', '/page-1', '/page-2']
};

export async function middleware(
  req: NextRequest
): Promise<NextResponse<unknown>> {
  // This section once hosted the logic for increasing the page counter metric
  // As it turns out though, NextJS prefetches all pages, so we can't use middleware
  // in order to count actual visits
  const authorizationToken = req.headers.get(
    process.env.AUTHZ_HEADER_KEY ?? 'Authorization'
  );
  LOGGER.debug(
    `Intercepted request to ${req.nextUrl.basePath}, authz token is ${authorizationToken}`
  );
  // Insert authorization logic here
  // if authorization fail, you can redirect to page /403 through the .redirect() method of NextResponse
  const response = NextResponse.next();
  response.headers.set(AUTHZ_HEADER_KEY, AuthorizationRole.ALL.toString());
  return response;
}
