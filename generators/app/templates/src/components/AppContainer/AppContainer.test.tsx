import React from 'react';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AppContainer from './AppContainer';
import { renderWithIntl } from '@/util/test-util';
import Environment from '@/model/framework/Environment';

describe('<AppContainer />', () => {
  test('it should mount with the given role, if a role is provided', () => {
    const childrenContent = <div data-testid='children'>Children Content</div>;
    const providedUserRole = 'ALL';
    const environment: Environment = {
      ADM_FE_URL: 'about:blank',
      ADM_BOTFR_URL: 'about:blank'
    };
    renderWithIntl(
      <AppContainer userRole={providedUserRole} environment={environment}>
        {childrenContent}
      </AppContainer>
    );

    const appContainer = screen.getByTestId('AppContainer');

    expect(appContainer).toBeInTheDocument();
  });
  test('it should mount with the NONE role, if no role is provided', () => {
    const childrenContent = <div data-testid='children'>Children Content</div>;
    const providedUserRole = '';
    const environment: Environment = {
      ADM_FE_URL: 'about:blank',
      ADM_BOTFR_URL: 'about:blank'
    };
    renderWithIntl(
      <AppContainer userRole={providedUserRole} environment={environment}>
        {childrenContent}
      </AppContainer>
    );

    const appContainer = screen.getByTestId('AppContainer');

    expect(appContainer).toBeInTheDocument();
  });
});
