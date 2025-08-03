/**
 * @jest-environment node
 */

import { NextResponse } from 'next/server';
import AppAreas from './constants/AppAreas';
import { AUTHZ_HEADER_KEY } from './constants/AppConstants';
import { AuthorizationRole } from './constants/AuthorizationRole';
import { config, middleware } from './middleware';
import { LinkType } from './model/LinkType';

describe('middleware config', () => {
  const registeredRelativePaths = ['/'].concat(
    AppAreas.map((area) => area.links)
      .flat()
      .filter((link) => link.linkType === LinkType.RELATIVE)
      .map((link) => link.link)
  );

  test("it should contain a 'match' property allowing all (and only) the registered relative paths", () => {
    expect(config).toHaveProperty('matcher', registeredRelativePaths);
    expect(config.matcher).toEqual(
      expect.arrayContaining(registeredRelativePaths)
    );
  });
});

describe('middleware', () => {
  test(`it should forward a response with header '${AUTHZ_HEADER_KEY}' having value '${AuthorizationRole.ALL.toString()}'`, async () => {
    const middlewareResponse: NextResponse = await middleware();
    expect(middlewareResponse).toHaveProperty('headers');
    expect(middlewareResponse.headers.get(AUTHZ_HEADER_KEY)).toBe(
      AuthorizationRole.ALL.toString()
    );
  });
});
