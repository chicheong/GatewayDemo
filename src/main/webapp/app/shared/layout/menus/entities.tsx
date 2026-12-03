import React, { Suspense } from 'react';
import { translate } from 'react-jhipster';

import { loadRemote } from '@module-federation/runtime';

import { NavDropdown } from './menu-components';

const EntitiesMenuItems = React.lazy(() => import('app/entities/menu').catch(() => import('app/shared/error/error-loading')));

const MicroserviceDemoEntitiesMenuItems = React.lazy(async () =>
  loadRemote<any>('microservicedemo/entities-menu').catch(() => import('app/shared/error/error-loading')),
);

const MicroserviceDemo2EntitiesMenuItems = React.lazy(async () =>
  loadRemote<any>('microservicedemo2/entities-menu').catch(() => import('app/shared/error/error-loading')),
);

const MicroserviceDemo1EntitiesMenuItems = React.lazy(async () =>
  loadRemote<any>('microservicedemo1/entities-menu').catch(() => import('app/shared/error/error-loading')),
);

export const EntitiesMenu = () => (
  <NavDropdown
    icon="th-list"
    name={translate('global.menu.entities.main')}
    id="entity-menu"
    data-cy="entity"
    style={{ maxHeight: '80vh', overflow: 'auto' }}
  >
    <Suspense fallback={<div>loading...</div>}>
      <EntitiesMenuItems />
    </Suspense>
    <Suspense fallback={<div>loading...</div>}>
      <MicroserviceDemoEntitiesMenuItems />
    </Suspense>
    <Suspense fallback={<div>loading...</div>}>
      <MicroserviceDemo2EntitiesMenuItems />
    </Suspense>
    <Suspense fallback={<div>loading...</div>}>
      <MicroserviceDemo1EntitiesMenuItems />
    </Suspense>
  </NavDropdown>
);
