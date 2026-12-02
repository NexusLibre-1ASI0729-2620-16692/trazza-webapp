import {Routes} from '@angular/router';
import {SideMenu} from './side-menu';
import {iamRoutes} from '../../../../iam/presentation/iam.routes';
import {matchmakingRoutes} from '../../../../matchmaking/presentation/matchmaking.routes';
import {executionRoutes} from '../../../../execution/presentation/execution.routes';
import {billingRoutes} from '../../../../billing/presentation/billing.routes';
import {reputationRoutes} from '../../../../reputation/presentation/reputation.routes';
import {UserRole} from '../../../../iam/domain/model/user-role.value-object';

const contexts: Record<string, Routes> = {
  iam: iamRoutes, matchmaking: matchmakingRoutes, execution: executionRoutes, billing: billingRoutes,
  reputation: reputationRoutes
};

const findRoute = (link: string) => {
  const [, context, ...rest] = link.split('/');
  return contexts[context]?.find(route => route.path === rest.join('/'));
};

describe('SideMenu', () => {
  const allOptions = [...SideMenu.CARRIER_OPTIONS, ...SideMenu.MERCHANT_OPTIONS];

  it('links every option to an existing page', () => {
    for (const option of allOptions) {
      if (option.link === '/dashboard') continue;
      expect(findRoute(option.link)).withContext(option.link).toBeDefined();
    }
  });

  it('does not offer carrier-only pages to merchants', () => {
    for (const option of SideMenu.MERCHANT_OPTIONS) {
      const roles = (findRoute(option.link)?.data?.['roles'] ?? []) as string[];
      expect(roles.length === 0 || roles.includes(UserRole.MERCHANT)).withContext(option.link).toBeTrue();
    }
  });
});
