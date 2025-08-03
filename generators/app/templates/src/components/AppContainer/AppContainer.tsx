'use client';
import React, { FC } from 'react';
import useAuthorizationStore from '@/store/authorizationStore';
import { AuthorizationRole } from '@/constants/AuthorizationRole';
import Environment from '@/model/framework/Environment';
import useEnvironmentStore from '@/store/environmentStore';
import useLoadingProgressStore from '@/store/loadingProgressStore';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import ViewContainer from '../ViewContainer/ViewContainer';

export interface AppContainerProps {
  children: React.ReactNode;
  userRole: string;
  environment: Environment;
}

const AppContainer: FC<AppContainerProps> = (props) => {
  useAuthorizationStore((state) => state.setRole)(
    props.userRole ? props.userRole : AuthorizationRole.NONE.toString()
  );
  useEnvironmentStore((state) => state.setEnvironment)(props.environment);

  const { loading } = useLoadingProgressStore();
  return (
    <>
      <LoadingSpinner show={loading} />
      <ViewContainer>{props.children}</ViewContainer>
    </>
  );
};

export default AppContainer;
